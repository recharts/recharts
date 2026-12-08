import{R as t}from"./iframe-BsA5CqBd.js";import{R as D,l as p}from"./zIndexSlice-CTZSpi5O.js";import{L as v}from"./LineChartArgs-RxgmzGgS.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-Ccbp5G8o.js";import{C as M}from"./CartesianGrid-BMk4JttY.js";import{X as $}from"./XAxis-B85BYO7c.js";import{Y as I}from"./YAxis-DzW9XyOx.js";import{L as O}from"./Legend-Dt1U3Yov.js";import{T as W}from"./Tooltip-BcRvNnL8.js";import{L as f}from"./Line-CCcKNfR_.js";import{C as X}from"./Curve-BGA6gQCq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D0MGdvzl.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B_8Wiiux.js";import"./index-PunbISYg.js";import"./index-D0TQYY7T.js";import"./RechartsWrapper-Crxvf9tg.js";import"./axisSelectors-CReshegT.js";import"./polarAxisSelectors-Bdyzbo77.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B-lx83Er.js";import"./index-D5Xihwx6.js";import"./index-BIzYBGV9.js";import"./renderedTicksSlice-aPHagn_p.js";import"./index-CUhLLS6l.js";import"./fillDefinitions-mS04Aa88.js";import"./CartesianChart-CGtpD0iU.js";import"./chartDataContext-C40hO9Gt.js";import"./CategoricalChart-iNKXwlae.js";import"./CartesianAxis-Ci87u8wd.js";import"./Layer-B48BI3jL.js";import"./Text-DA6eptO8.js";import"./ZIndexLayer-v9oHYZtO.js";import"./Label-D5k2RUrt.js";import"./types-a5VdLqQm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-SIMQor86.js";import"./symbol-DWOeKtWf.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dl987FLv.js";import"./uniqBy-Dw--HoiA.js";import"./iteratee-DmHjcMYQ.js";import"./isArguments-xMFJhV03.js";import"./useAnimationId-D6kfLwxh.js";import"./Cross-DfdwVD5k.js";import"./Rectangle-Dvu9_aSz.js";import"./util-Dxo8gN5i.js";import"./Sector-Dapbp1Sn.js";import"./getRadiusAndStrokeWidthFromDot-Cgb_ZLVh.js";import"./useZoomAwareAnimation-DW6r_wDx.js";import"./dataEntryStyles-Cpzy94PD.js";import"./ActivePoints-TRt032LU.js";import"./Dot-Dlh4-uv3.js";import"./activeStyles-BqIozJbk.js";import"./ErrorBarContext-mNJu_IuT.js";import"./SetGraphicalItem-BMTnOHVc.js";import"./ActiveShapeUtils-BtWY_F6n.js";import"./useEffectiveDataKey-DYSuUzVX.js";import"./step-C0m9nBVz.js";const zt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Ht=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(E=(x=s.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};export{s as CustomLineShapeChart,Ht as __namedExportsOrder,zt as default};
