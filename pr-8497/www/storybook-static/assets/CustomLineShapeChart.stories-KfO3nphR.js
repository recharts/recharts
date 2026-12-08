import{R as t}from"./iframe-DGesmhLi.js";import{R as D,l as p}from"./zIndexSlice-WuNjvjek.js";import{L as v}from"./LineChartArgs-RxgmzGgS.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-DN33ypHh.js";import{C as M}from"./CartesianGrid-chqD1bgv.js";import{X as $}from"./XAxis-ks4DrKgB.js";import{Y as I}from"./YAxis-DyAEooqe.js";import{L as O}from"./Legend-BjrjY_Y2.js";import{T as W}from"./Tooltip-DxzOW66z.js";import{L as f}from"./Line-BK0IEXvY.js";import{C as X}from"./Curve-JUMG91ut.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CEKtfOWH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DhIt5nlR.js";import"./index-hY8pduU5.js";import"./index-CEMfRbsx.js";import"./RechartsWrapper-C0jc85JR.js";import"./axisSelectors-CEpT93IM.js";import"./polarAxisSelectors-Dt-jj8ap.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bvmqcy9P.js";import"./index-CwRH-X28.js";import"./index-CpWqBKqt.js";import"./renderedTicksSlice-wvRQJYtr.js";import"./index-DpNCySaW.js";import"./fillDefinitions-CE5IcQMI.js";import"./CartesianChart-Y_f8yENe.js";import"./chartDataContext-DOrZuxrk.js";import"./CategoricalChart-nY6bCqlS.js";import"./CartesianAxis-CPAn6YxS.js";import"./Layer-CPYZrzD6.js";import"./Text-BT8urEin.js";import"./ZIndexLayer-DomeMTFM.js";import"./Label-LoCymn4l.js";import"./types-jZYkQkaf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B0oWqiWv.js";import"./symbol-CBox61pO.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BZEtILgr.js";import"./uniqBy-BibiG6RX.js";import"./iteratee-BfokSBjM.js";import"./isArguments-CIy8WeK-.js";import"./useAnimationId-DHsBjQAD.js";import"./Cross-kgORemyr.js";import"./Rectangle-QfoJ2x-z.js";import"./util-Dxo8gN5i.js";import"./Sector-D83YeyLC.js";import"./getRadiusAndStrokeWidthFromDot-mTuaDtHz.js";import"./useZoomAwareAnimation-CVroMSoJ.js";import"./dataEntryStyles-rTX-_Dkp.js";import"./ActivePoints-BaaJvc47.js";import"./Dot-B6xgGl_I.js";import"./activeStyles-B6Nt-Y1f.js";import"./ErrorBarContext-B_oOI55X.js";import"./SetGraphicalItem-e65eUKz6.js";import"./ActiveShapeUtils-AFOwwj6S.js";import"./useEffectiveDataKey-B2XIFEPP.js";import"./step-Cu4ohVzv.js";const zt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Ht=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
