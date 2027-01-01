import{R as t}from"./iframe-CzRqf1VG.js";import{R as D,m as p}from"./zIndexSlice-dm2tYaTO.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-7Rq9UciY.js";import{C as M}from"./CartesianGrid-BJr_A6yj.js";import{X as $}from"./XAxis-BqdG6Bkk.js";import{Y as I}from"./YAxis-BTvRRjyM.js";import{L as O}from"./Legend-Ce_yazq6.js";import{T as W}from"./Tooltip-DlSVz589.js";import{L as f}from"./Line-Cb6FzxTU.js";import{C as X}from"./Curve-DX1b1yVd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D24ogZDc.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CcU1rvlY.js";import"./index-CATk9euX.js";import"./index-G97c_3XR.js";import"./RechartsWrapper-h-0P6gFS.js";import"./axisSelectors-C-0n85Li.js";import"./viewport-fiTXw5ds.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BVWQRdM2.js";import"./index-CfbmfIQm.js";import"./renderedTicksSlice-C0irHMiY.js";import"./index-aa8QseeC.js";import"./fillDefinitions-BHTBhBkJ.js";import"./CartesianChart-DmifJm7b.js";import"./chartDataContext-BSYWW9RP.js";import"./CategoricalChart-1mDvBA9Y.js";import"./getTicks-B8JcWAiP.js";import"./Text-BO1E4dF1.js";import"./ZIndexLayer-DhLhucrU.js";import"./CartesianAxis-BLSGureN.js";import"./tags-1ets24TJ.js";import"./Layer-D8nKJeCI.js";import"./Label-JEg1r5ST.js";import"./types-BDhzc4gc.js";import"./zoomAnimationRegistry-Dbtlsz0S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-MV7jYYQy.js";import"./symbol-DETzyOk2.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-CCMTw3EL.js";import"./Cross-BfL4gDDr.js";import"./Rectangle-4h1G0n0L.js";import"./util-Dxo8gN5i.js";import"./Sector-BlTwXIK4.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-8pdNPTLb.js";import"./ActivePoints-Dm4WoLW2.js";import"./Dot-B338owqj.js";import"./activeStyles-DI5P6US1.js";import"./ErrorBarContext-Cmq8WBOF.js";import"./SetGraphicalItem-diJxBfLt.js";import"./useIsDotOffScreen-BamiRjJ8.js";import"./ActiveShapeUtils-CV6ow5jK.js";import"./useEffectiveDataKey-DQ_1PJF9.js";import"./step-BK1DSkvD.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=l=>{const{tick:i,tickInterval:h=30,...c}=l,{points:m}=c,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],e=m[a];if(r!=null&&e!=null&&p(r.x)&&p(r.y)&&p(e.x)&&p(e.y)){let o=Math.abs(r.x-e.x);const g=(e.x-r.x)/o,u=(e.y-r.y)/o,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(o/h-1)),R=o/P;let n=h/2,{x:y,y:C}=r;for(;o-n>0;)o-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},i)),n=R}}return t.createElement("g",{style:{color:c.stroke}},t.createElement(X,{...c}),d)},s={render:l=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...l},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:i=>t.createElement(k,{...i,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:i=>t.createElement(k,{...i,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height="100%">
        <LineChart {...args}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
          <Tooltip cursor={{
          stroke: 'gold',
          strokeWidth: 2
        }} defaultIndex={3} />
          <Line type="linear" dataKey="pv" stroke="#8884d8" activeDot={{
          r: 8
        }} shape={(payload: CurveProps) => <CustomLineShapeProps {...payload} tick={<circle r={5} fill="currentColor" />} />} />
          <Line type="linear" dataKey="uv" stroke="#82ca9d" shape={(payload: CurveProps) => <CustomLineShapeProps {...payload} tick={<rect x={-5} y={-5} width={10} height={10} fill="currentColor" />} />} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    width: 500,
    height: 300,
    data: pageData,
    margin: {
      top: 5,
      right: 30,
      left: 20,
      bottom: 5
    }
  }
}`,...(E=(x=s.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};export{s as CustomLineShapeChart,Jt as __namedExportsOrder,Ht as default};
