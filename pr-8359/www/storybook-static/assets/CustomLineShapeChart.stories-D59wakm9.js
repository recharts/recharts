import{R as t}from"./iframe-BQp9AnkL.js";import{R as D,l as p}from"./zIndexSlice-D9wrM57n.js";import{L as v}from"./LineChartArgs-C6kzjQAk.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-BvJPIAU_.js";import{C as M}from"./CartesianGrid-0sWB_SEj.js";import{X as $}from"./XAxis-BH-adoyq.js";import{Y as I}from"./YAxis-BntSr9kw.js";import{L as O}from"./Legend-DJDmQU-s.js";import{T as W}from"./Tooltip-C_i2GXWz.js";import{L as f}from"./Line-BZsWd-Go.js";import{C as X}from"./Curve-7NGs_5Ch.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-fP7-2mji.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Cn35XGNh.js";import"./index-ubZTHwgm.js";import"./index-bFkhS2nS.js";import"./RechartsWrapper-1jly2IcK.js";import"./axisSelectors-1gXggY_X.js";import"./polarAxisSelectors-T84K88Va.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ydjON069.js";import"./index-ZFQ6GX62.js";import"./index-C6Q9mS4C.js";import"./renderedTicksSlice-HTJnYnNE.js";import"./index-BiKaegDd.js";import"./fillDefinitions-I5u7OrRY.js";import"./CartesianChart-0nrbAMn1.js";import"./chartDataContext-u1zejJMd.js";import"./CategoricalChart-BLmneoUF.js";import"./CartesianAxis-ngxTJY09.js";import"./Layer-B_KOLTQx.js";import"./Text-CAKUvfmy.js";import"./ZIndexLayer-jhG-fbGs.js";import"./Label-oOM1mTcp.js";import"./types-HXvmeqY9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-2CTdILp9.js";import"./symbol-Dh55Irfr.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BUJvwAcY.js";import"./uniqBy-49nP1pe0.js";import"./iteratee-CjmEdIh3.js";import"./isArguments-yB-y1yaH.js";import"./useAnimationId-CJe5RVzJ.js";import"./Cross-Do-dEvhe.js";import"./Rectangle-VEb7PpYV.js";import"./util-Dxo8gN5i.js";import"./Sector-DTKYmg9Y.js";import"./getRadiusAndStrokeWidthFromDot-Bjxq3hxO.js";import"./useZoomAwareAnimation-CafkW3ix.js";import"./dataEntryStyles-nxBiU6Af.js";import"./ActivePoints-yAday5S7.js";import"./Dot-C_Cpc8Y-.js";import"./activeStyles-BaH7o0-P.js";import"./ErrorBarContext-Cc4wkcU2.js";import"./SetGraphicalItem-DR6MrOz4.js";import"./ActiveShapeUtils-Dfv9rwr2.js";import"./useEffectiveDataKey-qqgjgFc2.js";import"./step-DAGsje_C.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
