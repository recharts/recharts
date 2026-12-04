import{R as t}from"./iframe-DGK7ftz0.js";import{R as D,l as p}from"./zIndexSlice-Dz-dPokz.js";import{L as v}from"./LineChartArgs-B5EKjR8R.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-6dlrV9wO.js";import{C as M}from"./CartesianGrid-DjJwliSg.js";import{X as $}from"./XAxis-CmRF6NLt.js";import{Y as I}from"./YAxis-lzmryVHz.js";import{L as O}from"./Legend-D3F03W60.js";import{T as W}from"./Tooltip-Cuv1z1eY.js";import{L as f}from"./Line-DyQM1lt-.js";import{C as X}from"./Curve-DbXw_t77.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-akUUVTvU.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-U3D2IsDH.js";import"./index-EgHmP0q7.js";import"./index-DYMfj0qp.js";import"./RechartsWrapper-1Ukjj6JU.js";import"./axisSelectors-CV1muoOR.js";import"./polarAxisSelectors-C0m5MCF0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3eHVvZ2.js";import"./index-C08Q30EB.js";import"./index-BNAwBu-h.js";import"./renderedTicksSlice-DPxUqE76.js";import"./index-P1d4iAqI.js";import"./fillDefinitions-DRPWsASc.js";import"./CartesianChart-ChAtQvw0.js";import"./chartDataContext-DgMb0i64.js";import"./CategoricalChart-3YRg5HVM.js";import"./CartesianAxis-Bf7Npq0d.js";import"./Layer-DHy9Vh_A.js";import"./Text-1Cmp6WqQ.js";import"./ZIndexLayer-ChM1w7wV.js";import"./Label-DFnkEgTG.js";import"./types-CrvBZoi4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DDPDyP9r.js";import"./symbol-DUcwY-Cz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BVhenc7R.js";import"./uniqBy-D2VTcnON.js";import"./iteratee-BR2GuT-t.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-anWuNFrB.js";import"./Cross-CpfZbvDS.js";import"./Rectangle-Bfd14Ynl.js";import"./util-Dxo8gN5i.js";import"./Sector-CL5iPFTC.js";import"./getRadiusAndStrokeWidthFromDot-Bq4G9SOq.js";import"./useZoomAwareAnimation-CsMiRqeQ.js";import"./dataEntryStyles-lEAS4YlU.js";import"./ActivePoints-BHpdG5ep.js";import"./Dot-f0WKIG3t.js";import"./activeStyles-DwwCuQt3.js";import"./ErrorBarContext-DCsxjvAN.js";import"./SetGraphicalItem-a3pbySYW.js";import"./ActiveShapeUtils-B8_13Bcq.js";import"./useEffectiveDataKey-D7uJ8kcO.js";import"./step-uvsIV_DB.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
