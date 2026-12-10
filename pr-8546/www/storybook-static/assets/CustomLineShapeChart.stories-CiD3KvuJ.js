import{R as t}from"./iframe-ANRnBaYR.js";import{R as D,l as s}from"./zIndexSlice-ChdA3aSo.js";import{L as v}from"./LineChartArgs-CRL72UCl.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-DKukirO_.js";import{C as M}from"./CartesianGrid-Db-uZhxA.js";import{X as $}from"./XAxis-CeD-tB99.js";import{Y as I}from"./YAxis-DR0J9MPu.js";import{L as O}from"./Legend-z4Y1iCJg.js";import{T as W}from"./Tooltip-BAxgZW65.js";import{L as f}from"./Line-CiEqzuAn.js";import{C as X}from"./Curve-Bbrqb1Gf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BA9EaGCA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DXAOHN4q.js";import"./index-BEGqseJB.js";import"./index-dxytBu9A.js";import"./RechartsWrapper-Bc_dFFQY.js";import"./axisSelectors-Dg0s-4bx.js";import"./polarAxisSelectors-CdfCJQGz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C9c-wZ-h.js";import"./index-BXhBpTWg.js";import"./renderedTicksSlice-DwghwoUa.js";import"./index-8wH0eHaf.js";import"./fillDefinitions-RlEYvLAc.js";import"./CartesianChart-BO8PDuvi.js";import"./chartDataContext-B_lwsAvo.js";import"./CategoricalChart-NoOmZ4ec.js";import"./CartesianAxis-5At60L9g.js";import"./tags-1ets24TJ.js";import"./Layer-G4ZqHH_B.js";import"./Text-DokwjaV-.js";import"./ZIndexLayer-BuFVHUgU.js";import"./Label-CtkxQCuc.js";import"./types-BfKFHdU-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-C0_AD36Q.js";import"./symbol-DcHmrwTI.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-VTG1T1Wg.js";import"./Cross-BIQH5jlA.js";import"./Rectangle-DFFBfHtG.js";import"./util-Dxo8gN5i.js";import"./Sector-C3_o7Mrc.js";import"./getRadiusAndStrokeWidthFromDot-YhLdjZTb.js";import"./dataEntryStyles-Bn9Vh9TW.js";import"./ActivePoints-DMEgcQmI.js";import"./Dot-3ufUc1co.js";import"./activeStyles-DmA3TvNk.js";import"./ErrorBarContext-ECi1ZQ5H.js";import"./SetGraphicalItem-hLnk-UkY.js";import"./ActiveShapeUtils-CCy27k09.js";import"./useEffectiveDataKey-DaZDRnKh.js";import"./step-9VfKXfnn.js";const Nt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(s(r.x)&&s(r.y)&&s(i.x)&&s(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},p={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},qt=["CustomLineShapeChart"];var L,x,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(E=(x=p.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};export{p as CustomLineShapeChart,qt as __namedExportsOrder,Nt as default};
