import{R as t}from"./iframe-waYstEXg.js";import{R as D,l as s}from"./zIndexSlice-Cg7RkfjY.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CPvqlULE.js";import{C as M}from"./CartesianGrid-COal0mbD.js";import{X as $}from"./XAxis-C6EQQslI.js";import{Y as I}from"./YAxis-D8rOr60v.js";import{L as O}from"./Legend-DS3iyiei.js";import{T as W}from"./Tooltip-BnxjOjYc.js";import{L as f}from"./Line-DYBMxjQF.js";import{C as X}from"./Curve-BwrDRDHF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGtBEcc2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BQbhknH3.js";import"./index-B4b51wDW.js";import"./index-Be8TkfKk.js";import"./RechartsWrapper-B1cRRYq5.js";import"./axisSelectors-EtV1gDv4.js";import"./polarAxisSelectors-dFKw_FJs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DSYReN4Z.js";import"./index-CITzaAdH.js";import"./renderedTicksSlice-DBLOL_G6.js";import"./index-D48AMY0a.js";import"./fillDefinitions-z8Qkkta7.js";import"./CartesianChart-Do2D8CEs.js";import"./chartDataContext-BG2tlQEF.js";import"./CategoricalChart-Bu5QJiZ2.js";import"./CartesianAxis-Cv4OadU-.js";import"./tags-1ets24TJ.js";import"./Layer-kSCIXuZ-.js";import"./Text-CAO28t_v.js";import"./ZIndexLayer-fcorl5lK.js";import"./Label-hZTMP7Mq.js";import"./types-Cx17Dba3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-darAED-G.js";import"./symbol-XwuXsJx8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-DeOBBF48.js";import"./Cross-Cew02I3G.js";import"./Rectangle-BxE75Jxd.js";import"./util-Dxo8gN5i.js";import"./Sector-BuS_WhuI.js";import"./getRadiusAndStrokeWidthFromDot-C6uwgQyS.js";import"./dataEntryStyles-CHyEIxDG.js";import"./ActivePoints-Bacagvu1.js";import"./Dot-ERLpMv1_.js";import"./activeStyles-BYEnSOKt.js";import"./ErrorBarContext-BZiLkHlI.js";import"./SetGraphicalItem-CaKiSH4X.js";import"./ActiveShapeUtils-CO0Xit8Z.js";import"./useEffectiveDataKey-BIU0XAep.js";import"./step-BK_psWeP.js";const Nt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(s(r.x)&&s(r.y)&&s(i.x)&&s(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},p={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},qt=["CustomLineShapeChart"];var L,x,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
