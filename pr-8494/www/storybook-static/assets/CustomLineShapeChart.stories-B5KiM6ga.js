import{R as t}from"./iframe-BBMn1sxJ.js";import{R as D,l as p}from"./zIndexSlice-BsYm3ca8.js";import{L as v}from"./LineChartArgs-RxgmzGgS.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-DglWRgGJ.js";import{C as M}from"./CartesianGrid-CA_ZuzoE.js";import{X as $}from"./XAxis-nr-TMtuL.js";import{Y as I}from"./YAxis-B1wcDhKs.js";import{L as O}from"./Legend-B10enBu5.js";import{T as W}from"./Tooltip-DiZGpF8m.js";import{L as f}from"./Line-1Tk7TO-4.js";import{C as X}from"./Curve-Dmmo_wNe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1RmXFzF.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CazJxYIw.js";import"./index-DCXpTumE.js";import"./index-CmARLYLX.js";import"./RechartsWrapper-BsZdc5Cy.js";import"./axisSelectors-DK-i1GTJ.js";import"./polarAxisSelectors-BZAPUgQG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B2-3Q3Bt.js";import"./index-Cu_yUqPy.js";import"./index-BhEOFIYq.js";import"./renderedTicksSlice-C9sIDMrY.js";import"./index-BqcaAYTD.js";import"./fillDefinitions-CTa9QSD1.js";import"./CartesianChart-CE8V7v6N.js";import"./chartDataContext-BEM04aSA.js";import"./CategoricalChart-bIOYmOUA.js";import"./CartesianAxis-7dXThshP.js";import"./Layer-Bky8oXn0.js";import"./Text-Cz9n4Zt4.js";import"./ZIndexLayer-CxD8YhiQ.js";import"./Label-kOCJotbI.js";import"./types-B1lFUxwx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-WtmLs2-E.js";import"./symbol-Clh_7XbM.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BFASjen-.js";import"./uniqBy-DRIwSCiT.js";import"./iteratee-mcCSx28o.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-DEBmBj8j.js";import"./Cross-2px88o0V.js";import"./Rectangle-C9-epCBJ.js";import"./util-Dxo8gN5i.js";import"./Sector-BVQLFJwN.js";import"./getRadiusAndStrokeWidthFromDot-CtnWAUZ-.js";import"./useZoomAwareAnimation-DmKgQHqK.js";import"./dataEntryStyles-C7d4Ga8I.js";import"./ActivePoints--plJf-15.js";import"./Dot-Ceklb5fv.js";import"./activeStyles-CkmBcNQE.js";import"./ErrorBarContext-CiUhG46Q.js";import"./SetGraphicalItem-DiduNBlw.js";import"./ActiveShapeUtils-EKLN1X_D.js";import"./useEffectiveDataKey-C1Ryc0Zq.js";import"./step-Dw86NFZ0.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
