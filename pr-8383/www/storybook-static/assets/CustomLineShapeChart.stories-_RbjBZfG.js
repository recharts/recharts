import{R as t}from"./iframe-CnHBErZP.js";import{R as D,l as p}from"./zIndexSlice-D8bRGdqu.js";import{L as v}from"./LineChartArgs-C6kzjQAk.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-GW1sNOdE.js";import{C as M}from"./CartesianGrid-B35d4STX.js";import{X as $}from"./XAxis-D5G7_rSG.js";import{Y as I}from"./YAxis-D3JoOyU-.js";import{L as O}from"./Legend-BMnAC4sX.js";import{T as W}from"./Tooltip-DqEVoetp.js";import{L as f}from"./Line-CRLB4eJG.js";import{C as X}from"./Curve-DlR6rGE8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFuZL2FR.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B0TdJgHx.js";import"./index-C0wEowCW.js";import"./index-Igi17d_M.js";import"./RechartsWrapper-BsOIxC0T.js";import"./axisSelectors-CPEkDDl9.js";import"./polarAxisSelectors-CFlGBGns.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BN4FGTtD.js";import"./index-DKAiSXlQ.js";import"./index-ZhcGyP8v.js";import"./renderedTicksSlice-CeoIg3_0.js";import"./index-BE9_dK_V.js";import"./fillDefinitions-D8DiO8sh.js";import"./CartesianChart-Cw7BBLV6.js";import"./chartDataContext-cqu8cDje.js";import"./CategoricalChart-DEovEIRw.js";import"./CartesianAxis-CiI3ApCM.js";import"./Layer-gGVSn6_D.js";import"./Text-BLVvkBGv.js";import"./ZIndexLayer-B1gQQKU0.js";import"./Label-DBO28X7V.js";import"./types-DeXIhCLj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-aPwTak1X.js";import"./symbol-OLhKE67T.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DzKQVG1O.js";import"./uniqBy-C6QbutsO.js";import"./iteratee-CGcbAvHF.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-D7i8gVLi.js";import"./Cross-EBHRKDb2.js";import"./Rectangle-DFFEcJSB.js";import"./util-Dxo8gN5i.js";import"./Sector-kLZTWH9w.js";import"./getRadiusAndStrokeWidthFromDot-DUQWvfBa.js";import"./useZoomAwareAnimation-C9mZoGjB.js";import"./dataEntryStyles-B80gy-7p.js";import"./ActivePoints-COhIGSuA.js";import"./Dot-DqgRkjzF.js";import"./activeStyles-CdT17Vc2.js";import"./ErrorBarContext-D-3fIrTf.js";import"./SetGraphicalItem-BLFArc4k.js";import"./ActiveShapeUtils-BglqV0BD.js";import"./useEffectiveDataKey-Br8WJoO1.js";import"./step-ByHZyFYS.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
