import{R as t}from"./iframe-907sNDU3.js";import{R as D,l as s}from"./zIndexSlice-DTE8LQG9.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-BXV0rvUi.js";import{C as M}from"./CartesianGrid-DmeslNiB.js";import{X as $}from"./XAxis-CTiE_ZSR.js";import{Y as I}from"./YAxis-Btq3stgF.js";import{L as O}from"./Legend-DojgxCke.js";import{T as W}from"./Tooltip-BZYQgZ31.js";import{L as f}from"./Line-CbmvxsIF.js";import{C as X}from"./Curve-Dt4WU97W.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQb9KGf3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-sp_fJ8Ch.js";import"./index-BlWQy6yo.js";import"./index-CZU1cPyU.js";import"./RechartsWrapper-aictW2A6.js";import"./axisSelectors-4tlX4jnB.js";import"./polarAxisSelectors-D3I2qHH8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DriHLeXy.js";import"./index-Cjw6Hrwz.js";import"./renderedTicksSlice-lkVVqiio.js";import"./index-V8yZtY5H.js";import"./fillDefinitions-DAC8CP0o.js";import"./CartesianChart-D5he_Zwi.js";import"./chartDataContext-CmnNcfq0.js";import"./CategoricalChart-DYhRUe23.js";import"./CartesianAxis-BivoNhED.js";import"./tags-1ets24TJ.js";import"./Layer-DfzB-Kw2.js";import"./Text-CnNhVp3y.js";import"./ZIndexLayer-CZq6WDEc.js";import"./Label-9CNaZkAj.js";import"./types-DsI446lN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-C7BzPTwE.js";import"./symbol-CulpO1Q5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-DFAIO_wb.js";import"./Cross-hm5SIaET.js";import"./Rectangle-S1VtU6V4.js";import"./util-Dxo8gN5i.js";import"./Sector-LBc1p1a2.js";import"./getMaxDotSize-C-dUja52.js";import"./dataEntryStyles-BKPioIpT.js";import"./ActivePoints-UR00BXgB.js";import"./Dot-5HkX5HKI.js";import"./activeStyles-2pGNI3-Q.js";import"./ErrorBarContext-BTw0jOXC.js";import"./SetGraphicalItem-CLALsfBx.js";import"./ActiveShapeUtils-C1IId3bt.js";import"./useEffectiveDataKey-Df9Y4xW6.js";import"./step-dp0Z0TS0.js";const Nt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(s(r.x)&&s(r.y)&&s(i.x)&&s(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},p={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},qt=["CustomLineShapeChart"];var L,x,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
