import{R as t}from"./iframe-D7HQm5gu.js";import{w as p}from"./RechartsWrapper-DLzmnOXa.js";import{R as a}from"./zIndexSlice-Bizxl71f.js";import{C as n}from"./ComposedChart-ClMHLPIX.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-B6bhG7S-.js";import{X as d}from"./XAxis-LLcgxBtL.js";import{Y as h}from"./YAxis-CgxuqT-I.js";import{L as g}from"./Legend-BWDTD57Y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ch1v2l1s.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BHDZJCOo.js";import"./redux-toolkit.esm-DZjuwEdY.js";import"./index-oaUTTSVn.js";import"./index-BbIwdpRk.js";import"./polarAxisSelectors-B1gM04Rj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C4k7cmok.js";import"./index-xQDLhQms.js";import"./renderedTicksSlice-PpbvF341.js";import"./index-DhSh4TDi.js";import"./fillDefinitions-CDvuUuPU.js";import"./CartesianChart-SKRelaAU.js";import"./chartDataContext-v4Qim9MT.js";import"./CategoricalChart-DTQUmmdu.js";import"./getMaxDotSize-BGvNHez7.js";import"./dataEntryStyles-DYIHTe9B.js";import"./Label-Btkvk_pp.js";import"./Text-XHHTUD7V.js";import"./ZIndexLayer-DrUEjs16.js";import"./Layer-fwIj13xl.js";import"./Curve-DCvmjK1l.js";import"./types-C8O-i4qI.js";import"./step-CPwsTQjE.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Cdfvtqv6.js";import"./ActivePoints-DK6FzUa_.js";import"./Dot-CWq-n3Zc.js";import"./activeStyles-BHsQvkv_.js";import"./Symbols-DRDFuZat.js";import"./symbol-f_y0cRx_.js";import"./ErrorBarContext-BUWgew1Y.js";import"./SetGraphicalItem-C9XHBDRl.js";import"./ActiveShapeUtils-CAx73OSd.js";import"./useEffectiveDataKey-BvdrB8IV.js";import"./CartesianAxis-ClNcb_xb.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},gt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'useOffset',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    }
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as UseOffset,gt as __namedExportsOrder,ht as default};
