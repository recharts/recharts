import{R as t}from"./iframe-BfzIQHGG.js";import{R as D,l as p}from"./zIndexSlice-GBpCxI1D.js";import{L as v}from"./LineChartArgs-_4Tl32i6.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-Bf2Svjug.js";import{C as M}from"./CartesianGrid-xU3kJ4I4.js";import{X as $}from"./XAxis--zTm5vNr.js";import{Y as I}from"./YAxis-BRq_Or8T.js";import{L as O}from"./Legend-BaTC1lwh.js";import{T as W}from"./Tooltip-D76ko_Nz.js";import{L as f}from"./Line-Cy5sERpf.js";import{C as X}from"./Curve-BM8VgfVw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yOaJrwjR.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DY1eJaNR.js";import"./index-BGr50Yd8.js";import"./index-CNjAtr_T.js";import"./RechartsWrapper-B95_nW0E.js";import"./axisSelectors-BGFsVo4l.js";import"./polarAxisSelectors-fjTHClRI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CBLH7H9-.js";import"./index-CfotpF01.js";import"./index-C3rW0vIU.js";import"./renderedTicksSlice-DwhNS_Wp.js";import"./index-Dt7RoKV6.js";import"./fillDefinitions-t1v2mkly.js";import"./CartesianChart-C5GeVw46.js";import"./chartDataContext-C37yUBDb.js";import"./CategoricalChart-Cs6j6uEK.js";import"./CartesianAxis-DWiEgWU7.js";import"./Layer-CVKMKJCN.js";import"./Text-17QF-C_w.js";import"./ZIndexLayer-ZqO_EFEX.js";import"./Label-OfKf3V_n.js";import"./types-DxKs4Dli.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DDETMCdN.js";import"./symbol-DIRolr_G.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-jlHAVYEa.js";import"./uniqBy-BpdceXP8.js";import"./iteratee-CBHOPHx8.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-o4ZF7h-e.js";import"./Cross-DIm902o_.js";import"./Rectangle-DdyDxp8L.js";import"./util-Dxo8gN5i.js";import"./Sector-C2hycXMY.js";import"./getRadiusAndStrokeWidthFromDot-BVvIVXkJ.js";import"./useZoomAwareAnimation-B0PGl5cm.js";import"./dataEntryStyles-CF4l4UwA.js";import"./ActivePoints-D-yIrspl.js";import"./Dot-Zqf0qj73.js";import"./activeStyles-B2bcr51b.js";import"./ErrorBarContext-DOjV6xsD.js";import"./SetGraphicalItem-CbC-_YXZ.js";import"./ActiveShapeUtils-DnmSEhB_.js";import"./useEffectiveDataKey-BoHjZXlv.js";import"./step-4z-QjKKS.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
