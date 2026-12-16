import{R as e}from"./iframe-D7HQm5gu.js";import{R as s}from"./zIndexSlice-Bizxl71f.js";import{C as p}from"./ComposedChart-ClMHLPIX.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-ybSrbZJP.js";import{X as d}from"./XAxis-LLcgxBtL.js";import{Y as l}from"./YAxis-CgxuqT-I.js";import{R as h}from"./ReferenceArea-DxndfVvN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ch1v2l1s.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZjuwEdY.js";import"./index-oaUTTSVn.js";import"./index-BbIwdpRk.js";import"./RechartsWrapper-DLzmnOXa.js";import"./axisSelectors-BHDZJCOo.js";import"./polarAxisSelectors-B1gM04Rj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C4k7cmok.js";import"./index-xQDLhQms.js";import"./renderedTicksSlice-PpbvF341.js";import"./index-DhSh4TDi.js";import"./fillDefinitions-CDvuUuPU.js";import"./CartesianChart-SKRelaAU.js";import"./chartDataContext-v4Qim9MT.js";import"./CategoricalChart-DTQUmmdu.js";import"./CartesianAxis-ClNcb_xb.js";import"./tags-1ets24TJ.js";import"./Layer-fwIj13xl.js";import"./Text-XHHTUD7V.js";import"./ZIndexLayer-DrUEjs16.js";import"./Label-Btkvk_pp.js";import"./types-C8O-i4qI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-CBzTLm8e.js";import"./useAnimationId-Cdfvtqv6.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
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
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
