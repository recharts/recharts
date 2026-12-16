import{R as e}from"./iframe-D7HQm5gu.js";import{R as a}from"./zIndexSlice-Bizxl71f.js";import{C as p}from"./ComposedChart-ClMHLPIX.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-ybSrbZJP.js";import{X as f}from"./XAxis-LLcgxBtL.js";import{Y as l}from"./YAxis-CgxuqT-I.js";import{L as d}from"./Line-B6bhG7S-.js";import{R as h}from"./ReferenceLine-BWUxOIoO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ch1v2l1s.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZjuwEdY.js";import"./index-oaUTTSVn.js";import"./index-BbIwdpRk.js";import"./RechartsWrapper-DLzmnOXa.js";import"./axisSelectors-BHDZJCOo.js";import"./polarAxisSelectors-B1gM04Rj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C4k7cmok.js";import"./index-xQDLhQms.js";import"./renderedTicksSlice-PpbvF341.js";import"./index-DhSh4TDi.js";import"./fillDefinitions-CDvuUuPU.js";import"./CartesianChart-SKRelaAU.js";import"./chartDataContext-v4Qim9MT.js";import"./CategoricalChart-DTQUmmdu.js";import"./CartesianAxis-ClNcb_xb.js";import"./tags-1ets24TJ.js";import"./Layer-fwIj13xl.js";import"./Text-XHHTUD7V.js";import"./ZIndexLayer-DrUEjs16.js";import"./Label-Btkvk_pp.js";import"./types-C8O-i4qI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-BGvNHez7.js";import"./dataEntryStyles-DYIHTe9B.js";import"./Curve-DCvmjK1l.js";import"./step-CPwsTQjE.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Cdfvtqv6.js";import"./ActivePoints-DK6FzUa_.js";import"./Dot-CWq-n3Zc.js";import"./activeStyles-BHsQvkv_.js";import"./Symbols-DRDFuZat.js";import"./symbol-f_y0cRx_.js";import"./ErrorBarContext-BUWgew1Y.js";import"./SetGraphicalItem-C9XHBDRl.js";import"./ActiveShapeUtils-CAx73OSd.js";import"./useEffectiveDataKey-BvdrB8IV.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
