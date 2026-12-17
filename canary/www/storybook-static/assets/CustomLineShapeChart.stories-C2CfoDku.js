import{R as t}from"./iframe-P8ovW-_7.js";import{R as D,l as s}from"./zIndexSlice-mKppo-OL.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CalBGPom.js";import{C as M}from"./CartesianGrid-DA50-rKP.js";import{X as $}from"./XAxis-DUPr5x5Q.js";import{Y as I}from"./YAxis-DAFuV79q.js";import{L as O}from"./Legend-BdnLZE-t.js";import{T as W}from"./Tooltip-awHoojKJ.js";import{L as f}from"./Line-D2YSjpL3.js";import{C as X}from"./Curve-BU6FQ8vc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dkz5wpj6.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DR4kJMNV.js";import"./index-CodwTNbe.js";import"./index-x7ax77-B.js";import"./RechartsWrapper-DUP1gual.js";import"./axisSelectors-C0BNGVLs.js";import"./polarAxisSelectors-BoWy9YW3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Ch9uENXO.js";import"./index-CN0znjB6.js";import"./renderedTicksSlice-D4rKNl5g.js";import"./index-B3VeuVSS.js";import"./fillDefinitions-v8udK-mX.js";import"./CartesianChart-DLAVGbek.js";import"./chartDataContext-CAAsOZyQ.js";import"./CategoricalChart-Dou6nFdI.js";import"./CartesianAxis-C1UUB0s3.js";import"./tags-1ets24TJ.js";import"./Layer-BKBohMe5.js";import"./Text-D_PTffIw.js";import"./ZIndexLayer-Cr0fNRdm.js";import"./Label-efrstdxO.js";import"./types-ChVOpep4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-9xSJn1_v.js";import"./symbol-Ckrif7dd.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-D0XDwsB0.js";import"./Cross-Bcx2pP9m.js";import"./Rectangle-DrdrQ44-.js";import"./util-Dxo8gN5i.js";import"./Sector-ugwPruxd.js";import"./getMaxDotSize-DF8W743d.js";import"./dataEntryStyles-fSTlXJHJ.js";import"./ActivePoints-BLc4ot4W.js";import"./Dot-DxiZ0UXu.js";import"./activeStyles-Btme3yUx.js";import"./ErrorBarContext-BcNzdga2.js";import"./SetGraphicalItem-BmHnZ3PX.js";import"./ActiveShapeUtils-bWKfjmYB.js";import"./useEffectiveDataKey-B6Y2-BiT.js";import"./step-CmGqtx4F.js";const Nt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(s(r.x)&&s(r.y)&&s(i.x)&&s(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},p={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},qt=["CustomLineShapeChart"];var L,x,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
