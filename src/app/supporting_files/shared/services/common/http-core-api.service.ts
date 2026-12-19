
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { isPresent, mapToHttpParams, processError } from '../../util/raster-utils';
import { Observable, catchError, map, throwError, timeout } from 'rxjs';
import { CrudOperations } from './crud-operations';
import { baseUrl, lisBaseUrl } from '../../util/constants';
import { Page } from '../../models/page';

@Injectable({
  providedIn: 'root'
})
export class HttpCoreApiService implements CrudOperations {

  constructor(private http: HttpClient) { }


  /**
 * @description - Service to get list of objects
 * @param url - Rest end point
 * @param callback - Success callback is used to process the success response
 * @param errorCallback - Error callback is used to process the error response
 * @param params - Request params.
 * @param byPassExternalUrl - By pass external url from token.
 */
  public getAll<T>(url: string, callback: (dataList: T[]) => void, errorCallback: (error: any) => void,
    params?: HttpParams, byPassExternalUrl = false, isHisToken = false) {
    this.http.get<any>(url, { headers: this.setTokenInHeaders(byPassExternalUrl, false, isHisToken), params })
      .subscribe(data => {
        callback(data);
      }, (error: HttpErrorResponse) => {
        this.handleHttpError(errorCallback, error);
      });
  }



  /**
   * @description - Service to get one objects
   * @param url - Rest end point
   * @param callback - Success callback is used to process the success response
   * @param errorCallback - Error callback is used to process the error response
   * @param params - Http params.
   * @param byPassExternalUrl - By pass external url.
   * @param isHisToken - Is his token.
   * @param isPharmacyTokenNeeded - Is pharmacy token need to add in the headers.
   */
  public getOne<T>(url: string, callback: (data: T) => void, errorCallback: (error: HttpErrorResponse) => void, params?: HttpParams,
    byPassExternalUrl = false, isHisToken = false, isPharmacyTokenNeeded = true) {
    this.http.get<T>(url, { headers: this.setTokenInHeaders(byPassExternalUrl, false, isHisToken, isPharmacyTokenNeeded), params })
      .subscribe((data: T) => {
        callback(data);
      }, error => {
        this.handleHttpError(errorCallback, error);
      });
  }




  /**
   * @description - Service to get one objects
   * @param url - Rest end point
   * @param callback - Success callback is used to process the success response
   * @param errorCallback - Error callback is used to process the error response
   * @param params - Http params.
   */
  public get<T>(url: string,
    callback: (data: T) => void,
    errorCallback: (error: any) => void,
    params?: HttpParams) {
    return this.http.get<T>(url, {
      responseType: 'text' as 'json',
      headers: this.setTokenInHeaders(),
      params
    }).subscribe(
      (data: T) => {
        callback(data);
      },
      error => this.handleHttpError(errorCallback, error)
    );
  }


  /**
 * @description - Service to get page object depends upon the query
 * @param url - Rest end point
 * @param callback - Success callback is used to process the success response
 * @param errorCallback - Error callback is used to process the error response
 * @param params - Http params.
 */
  public getPage<Page>(url: string, callback: (data: Page) => void, errorCallback: (error: any) => void, params?: HttpParams) {
    this.http.get<Page>(url, { headers: this.setTokenInHeaders(), params })
      .subscribe((data: Page) => {
        callback(data);
      }, error => {
        this.handleHttpError(errorCallback, error);
      });
  }


  /**
* @description - Service to save object
* @param url - Rest end point
* @param receivedObject - Received object from form for save the object
* @param callback - Success callback is used to process the success response
* @param errorCallback - Error callback is used to process the error response
* @param params - Http params.
* @param byPassExternalUrl - By pass external url.
* @param isFileUpload - Is file upload.
* @param isHisToken - Is his token.
* @param isPharmacyTokenNeeded - Is pharmacy token need to add in the headers.
*/
  public save<T>(url: string, receivedObject: T, callback: (data: T) => void,
    errorCallback: (error: any) => void, params?: HttpParams, byPassExternalUrl = false, isFileUpload = false, isHisToken = false,
    isPharmacyTokenNeeded = true) {
    this.http.post<T>(url, JSON.stringify(receivedObject),
      { headers: this.setTokenInHeaders(byPassExternalUrl, isFileUpload, isHisToken, isPharmacyTokenNeeded), params })
      .pipe(catchError(error =>
        throwError(error)
      ))
      .subscribe((data: T) => {
        callback(data);
      }, error => {
        this.handleHttpError(errorCallback, error);
      });
  }


  /**
   * @description - Save as array buffer.
   * @param url - Url to fetch data.
   * @param receivedObject - Received object.
   * @param callback - Callback response.
   * @param errorCallback - Error callback response.
   * @param params - Http params.
   */
  public saveAsArrayBuffer(url: string, receivedObject: any, callback: (data: any) => void,
    errorCallback: (error: any) => void, params?: HttpParams) {
    this.http.post(url, JSON.stringify(receivedObject), {
      headers: this.setTokenInHeaders(), params,
      responseType: 'arraybuffer'
    })
      .pipe(catchError(error =>
        throwError(error)
      ))
      .subscribe((data) => {
        callback(data);
      }, error => {
        this.handleHttpError(errorCallback, error);
      });
  }

  /**
  * @description - Service to save object and time out request.
  * @param url - Rest end point
  * @param receivedObject - Received object from form for save the object
  * @param callback - Success callback is used to process the success response
  * @param errorCallback - Error callback is used to process the error response
  * @param params - Http params.
  * @param byPassExternalUrl - By pass external url.
  * @param isFileUpload - Is file upload.
  * @param isHisToken - Is his token.
  * @param isPharmacyTokenNeeded - Is pharmacy token need to add in the headers.
  * @param timeOutInMilliSeconds - Time out in milli seconds.
  */
  public timeOutInPostRequest<T>(url: string, receivedObject: T, callback: (data: T) => void,
    errorCallback: (error: any) => void, params?: HttpParams, byPassExternalUrl = false, isFileUpload = false, isHisToken = false,
    isPharmacyTokenNeeded = true, timeOutInMilliSeconds?: number) {
    this.http.post<T>(url, JSON.stringify(receivedObject),
      { headers: this.setTokenInHeaders(byPassExternalUrl, isFileUpload, isHisToken, isPharmacyTokenNeeded), params })
      .pipe(timeout(timeOutInMilliSeconds!), catchError(error =>
        throwError(error)
      ))
      .subscribe((data: T) => {
        callback(data);
      }, error => {
        this.handleHttpError(errorCallback, error);
      });
  }


  /**
   * @description - Service to update object
   * @param url - Rest end point
   * @param receivedObject - Received object from form for update the object
   * @param file - File to post as form data.
   * @param callback - Success callback is used to process the success response
   * @param errorCallback - Error callback is used to process the error response
   */
  public updateAsFormData<T>(url: string, receivedObjectKey: string, receivedObject: T, file: File,
    callback: (data: T) => void,
    errorCallback: (error: any) => void, params?: HttpParams) {
    const formData = new FormData();
    if (receivedObjectKey && receivedObject) {
      const receivedObjAsBlob = new Blob([JSON.stringify(receivedObject)], {
        type: 'application/json',
      });
      formData.append(receivedObjectKey, receivedObjAsBlob);
    }
    if (isPresent(file)) {
      formData.append('file', file);
    }
    return this.http.put<T>(url, formData, { headers: this.setTokenInHeaders(false, true), params }).subscribe(
      (data: T) => {
        callback(data);
      },
      error => isPresent(errorCallback) ? errorCallback(error) : this.handleError(error));
  }


  /**
   * @description - Service to save object
   * @param url - Rest end point
   * @param receivedObject - Received object from form for save the object
   * @param file - File to post as form data.
   * @param callback - Success callback is used to process the success response
   * @param errorCallback - Error callback is used to process the error response
   */
  public saveAsFormData<T>(url: string, receivedObjectKey: string, receivedObject: T, file: File,
    callback: (data: T) => void,
    errorCallback: (error: any) => void, params?: HttpParams) {
    const formData = new FormData();
    if (receivedObjectKey && receivedObject) {
      const receivedObjAsBlob = new Blob([JSON.stringify(receivedObject)], {
        type: 'application/json',
      });
      formData.append(receivedObjectKey, receivedObjAsBlob);
    }
    if (isPresent(file)) {
      formData.append('file', file);
    }
    return this.http.post<T>(url, formData, { headers: this.setTokenInHeaders(false, true), params }).subscribe(
      (data: T) => {
        callback(data);
      },
      error => isPresent(errorCallback) ? errorCallback(error) : this.handleError(error));
  }

  public saveAsFormDataPlain(
    url: string,
    file: File,
    callback: (data: any) => void,
    errorCallback: (error: any) => void,
    params?: HttpParams
  ) {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(url, formData, {
        headers: this.setTokenInHeaders(false, true),
        params,
        responseType: 'text',
        observe: 'response'
      })
      .subscribe(
        (response) => callback(response),
        (error) =>
          errorCallback ? errorCallback(error) : this.handleError(error)
      );
  }



  /**
 * @description - Search any Value.
 * @param searchUrl - Search URL.
 * @param mapParam - Map params.
 */
  public searchPaginationTypedValue(searchUrl: string, mapParam: Map<string, string>, responseType: string = 'json'):
    Observable<any | HttpErrorResponse> {
    return this.searchPaginationTypedDetails(`${lisBaseUrl}${searchUrl}`, mapParam, responseType);
  }

  /**
    * @description - Service to update object
    * @param url - Rest end point
    * @param receivedObject - Received object from form for update the object
    * @param callback - Success callback is used to process the success response
    * @param errorCallback - Error callback is used to process the error response
    * @param params - Http params.
    */
  public update<T>(url: string, receivedObject: T, callback: (data: T) => void,
    errorCallback: (error: any) => void, params?: HttpParams) {
    this.http.put<T>(url, JSON.stringify(receivedObject), { headers: this.setTokenInHeaders(), params })
      .subscribe((data: T) => {
        callback(data);
      }, error => {
        this.handleHttpError(errorCallback, error);
      });
  }



  /**
 * @description - Service to delete object
 * @param url - Rest end point
 * @param callback - Success callback is used to process the success response
 * @param errorCallback - Error callback is used to process the error response
 */
  public delete<T>(url: string, callback: () => void, errorCallback: (error: any) => void, params?: HttpParams) {
    this.http.delete(url, { headers: this.setTokenInHeaders(), params })
      .subscribe(() => {
        callback();
      }, error => {
        this.handleHttpError(errorCallback, error);
      });
  }


  /**
 * @description - Get response.
 * @param url - Url to fetch data.
 * @param callback - Success callback.
 * @param errorCallback - Error callback.
 * @param params - Params.
 * @param responseType - Response type.
 */
  public getResponse<T>(url: string, callback: (data: T) => void, errorCallback: (error: any) => void, params?: HttpParams,
    responseType?: string) {
    this.http.get<T>(url, { headers: this.setTokenInHeaders(), params, responseType: responseType as 'json' })
      .subscribe((data: T) => {
        callback(data);
      }, error => {
        this.handleHttpError(errorCallback, error);
      });
  }

  public getBlobResponse(
    url: string,
    callback: (data: HttpResponse<Blob>) => void,
    errorCallback: (error: any) => void,
    params?: HttpParams
  ) {
    this.http.get(url, {
        headers: this.setTokenInHeaders(),
        params,
        responseType: 'blob',
        observe: 'response'
      })
      .subscribe(
        (response) => callback(response),
        (error) => this.handleHttpError(errorCallback, error)
      );
  }



  /**
   * @description - Fetch async data using get request.
   * @param url - Url for fetching data's.
   * @param params - Http params.
   * @returns
   */
  public async fetchAsyncData(url: string, params: HttpParams) {
    return await this.http.get(url, { headers: this.setTokenInHeaders(), params }).toPromise();
  }

  /**
 * @description - Search typed details.
 * @param baserUrl - Base Url.
 * @param mapParam - Map param.
 * @param responseType - Response type.
 * @param byPassExternalUrl - Skip token.
 * @param isHmsDesktop - whether hms desktop or web
 */
  public searchPaginationTypedDetails(baserUrl: string, mapParam: Map<string, string>, responseType?: string,
    byPassExternalUrl = false, isHmsDesktop = false):
    Observable<any | HttpErrorResponse> {
    return this.http.get<any>(baserUrl, {
      observe: 'response',
      headers: this.setTokenInHeaders(byPassExternalUrl),
      params: mapToHttpParams(mapParam),
      responseType: responseType as 'json'
    }).pipe(map((res) => responseType === 'blob' ? res : (!isHmsDesktop ? ((res.body as Page).content) : res.body?.data)),
      catchError((error: HttpErrorResponse) => throwError(error)));
  }

  /**
  * @description - Service to append request headers for token
  * @param byPassExternalUrl - By pass external access url for desktop php used.
  * @param isFileUpload - Is file upload url content type no need.
  * @param isHisToken - Is his token needed for api call.
  * @param isPharmacyTokenNeeded - Is pharmacy token needed for api call.
  * @param isOnePayToken - Is one pay token needed for api call.
  */
  public setTokenInHeaders(byPassExternalUrl = false, isFileUpload = false, isHisToken = false, isPharmacyTokenNeeded = true,
    isOnePayToken = false): HttpHeaders {
    let headers = new HttpHeaders();
    if (isHisToken) {
      headers = headers.append('token', localStorage.getItem('hisToken') as string);
    }
    if (isOnePayToken) {
      headers = headers.append('token', localStorage.getItem('onePayToken') as string);
    }
    if (!byPassExternalUrl && !isFileUpload) {
      headers = headers.append('Content-Type', 'application/json');
    }
    if (!byPassExternalUrl && isPharmacyTokenNeeded && !isHisToken) { // token removed for his desktop by pass url.
      const token = localStorage.getItem('token');
      if (token) {
        headers = headers.append('token', token);
      }
      if (!isFileUpload && !headers.has('Content-Type')) {
        headers = headers.append('Content-Type', 'application/json');
      }
    }
    const token = localStorage.getItem('oauthToken');
    if (token != null && token) {
      headers = headers.append('Authorization', 'Bearer ' + localStorage.getItem('oauthToken'));
      // console.log(token);
    }

    return headers;
  }


  /**
 * @description - Get user id from local storage
 */
  public getUserId(): string {
    return localStorage.getItem('userId') as string;
  }



  /**
  * @description - Service to handle error
  * @param error - Passing received error object
  */
  public handleError(error: HttpErrorResponse | any) {
    return (processError(error));
  }


  /**
 * @description - Save http client.
 * @param url - Post url.
 * @param object - Post object.
 * @param params - Http params.
 * @param byPassExternalUrl - Is by pass external url.
 * @param isFileUpload - Is file upload needed.
 * @param isHisToken - Is his token needed.
 * @param isPharmacyTokenNeeded - Is pharmacy token needed.
 * @param isOnePayToken - Is one pay token needed.
 * @param timeOutInMilliSeconds - Time out in milli seconds.
 */
  public onPost(url: string, object: any, params?: HttpParams, byPassExternalUrl = false, isFileUpload = false, isHisToken = false,
    isPharmacyTokenNeeded = true, isOnePayToken = false, timeOutInMilliSeconds?: number): Observable<any> {
    return this.http.post(url, JSON.stringify(object), {
      headers: this.setTokenInHeaders(byPassExternalUrl, isFileUpload, isHisToken,
        isPharmacyTokenNeeded, isOnePayToken), params
    });
  }


  /**
  * @description - Search any Value.
  * @param searchUrl - Search URL.
  * @param params - Http params.
  */
  public searchByPageable(searchUrl: string, params: HttpParams, byPassExternalUrl = false, isFileUpload = false,
    isHisToken = false): Observable<any | HttpErrorResponse> {
    return this.http.get<any>(searchUrl, { headers: this.setTokenInHeaders(byPassExternalUrl, isFileUpload, isHisToken), params })
      .pipe(map((res) => res), catchError((error: HttpErrorResponse) => throwError(error)));
  }


  /**
  * @description - Search any Value.
  * @param searchUrl - Search URL.
  * @param mapParam - Map params.
  */
  public searchTypedValue(searchUrl: string, mapParam: Map<string, string>): Observable<any | HttpErrorResponse> {
    return this.searchTypedDetails(searchUrl, mapParam);
  }

  /**
 * @description - Save as form data in http client.
 * @param url - Post url.
 * @param object - Post object.
 * @param params - Http params.
 * @param byPassExternalUrl - Is by pass external url.
 * @param isFileUpload - Is file upload needed.
 * @param isHisToken - Is his token needed.
 * @param isPharmacyTokenNeeded - Is pharmacy token needed.
 * @param isOnePayToken - Is one pay token needed.
 * @param timeOutInMilliSeconds - Time out in milli seconds.
 */
  public onPostAsFormData(url: string, object: any, params?: HttpParams, byPassExternalUrl = false,
    isFileUpload = false, isHisToken = false, isPharmacyTokenNeeded = true, isOnePayToken = false,
    timeOutInMilliSeconds?: number): Observable<any> {
    return this.http.post(url, object, {
      headers: this.setTokenInHeaders(byPassExternalUrl, isFileUpload, isHisToken,
        isPharmacyTokenNeeded, isOnePayToken), params
    });
  }


  /**
 * @description - Search typed details.
 * @param baserUrl - Base Url.
 * @param searchValue - Search value.
 * @param paramName - Search param name.
 * @param params - Http params.
 */
  public searchTypedDetails(baserUrl: string,
    mapParam: Map<string, string>): Observable<any | HttpErrorResponse> {
    return this.http.get<any>(baserUrl, { headers: this.setTokenInHeaders(), params: mapToHttpParams(mapParam) })
      .pipe(map((res) => res), catchError((error: HttpErrorResponse) => throwError(error)));
  }


  private handleHttpError(errorCallback: any, error: HttpErrorResponse) {
    if (isPresent(errorCallback)) {
      errorCallback(error);
    } else {
      this.handleError(error);
    }
  }


}
