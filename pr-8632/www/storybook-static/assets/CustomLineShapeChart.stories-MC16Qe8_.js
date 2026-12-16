import{R as t}from"./iframe-D7HQm5gu.js";import{R as D,l as s}from"./zIndexSlice-Bizxl71f.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-DxI8YypF.js";import{C as M}from"./CartesianGrid-ybSrbZJP.js";import{X as $}from"./XAxis-LLcgxBtL.js";import{Y as I}from"./YAxis-CgxuqT-I.js";import{L as O}from"./Legend-BWDTD57Y.js";import{T as W}from"./Tooltip-UbCr4Nop.js";import{L as f}from"./Line-B6bhG7S-.js";import{C as X}from"./Curve-DCvmjK1l.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ch1v2l1s.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZjuwEdY.js";import"./index-oaUTTSVn.js";import"./index-BbIwdpRk.js";import"./RechartsWrapper-DLzmnOXa.js";import"./axisSelectors-BHDZJCOo.js";import"./polarAxisSelectors-B1gM04Rj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C4k7cmok.js";import"./index-xQDLhQms.js";import"./renderedTicksSlice-PpbvF341.js";import"./index-DhSh4TDi.js";import"./fillDefinitions-CDvuUuPU.js";import"./CartesianChart-SKRelaAU.js";import"./chartDataContext-v4Qim9MT.js";import"./CategoricalChart-DTQUmmdu.js";import"./CartesianAxis-ClNcb_xb.js";import"./tags-1ets24TJ.js";import"./Layer-fwIj13xl.js";import"./Text-XHHTUD7V.js";import"./ZIndexLayer-DrUEjs16.js";import"./Label-Btkvk_pp.js";import"./types-C8O-i4qI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DRDFuZat.js";import"./symbol-f_y0cRx_.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-Cdfvtqv6.js";import"./Cross-Dybu-rP3.js";import"./Rectangle-CBzTLm8e.js";import"./util-Dxo8gN5i.js";import"./Sector-DMy6ykiH.js";import"./getMaxDotSize-BGvNHez7.js";import"./dataEntryStyles-DYIHTe9B.js";import"./ActivePoints-DK6FzUa_.js";import"./Dot-CWq-n3Zc.js";import"./activeStyles-BHsQvkv_.js";import"./ErrorBarContext-BUWgew1Y.js";import"./SetGraphicalItem-C9XHBDRl.js";import"./ActiveShapeUtils-CAx73OSd.js";import"./useEffectiveDataKey-BvdrB8IV.js";import"./step-CPwsTQjE.js";const Nt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(s(r.x)&&s(r.y)&&s(i.x)&&s(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},p={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},qt=["CustomLineShapeChart"];var L,x,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
