import{R as e}from"./iframe-Dgn5DCJH.js";import{R as a}from"./zIndexSlice-QqS8Z36Y.js";import{C as p}from"./ComposedChart-FE6ZpSHp.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Cdw1jjGb.js";import{X as f}from"./XAxis-CfRLXq_w.js";import{Y as l}from"./YAxis-ZWcbrHis.js";import{L as d}from"./Line-C-e1Y-MZ.js";import{R as h}from"./ReferenceLine-C7GJBR8G.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BeXaPGxs.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C7nXmpXI.js";import"./index-CqO9CyqD.js";import"./index-DTNA8n4w.js";import"./RechartsWrapper-CEkfW5RD.js";import"./axisSelectors-B9bhl8ee.js";import"./polarAxisSelectors-C7bpG1p9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJ66e0tx.js";import"./index-Dac3IUzf.js";import"./renderedTicksSlice-IsYz7uTL.js";import"./index-Ce3lO8U-.js";import"./fillDefinitions-CHnWZbRz.js";import"./CartesianChart-B85Ek9nY.js";import"./chartDataContext-D2GTyuwe.js";import"./CategoricalChart-Cuyj_b8v.js";import"./CartesianAxis-BhlMQfNl.js";import"./tags-1ets24TJ.js";import"./Layer-CZaJJLMf.js";import"./Text-CMQp06--.js";import"./ZIndexLayer-ByUQiM3v.js";import"./Label-Cmtn2BVM.js";import"./types-BOPncRt_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CCiI2tFT.js";import"./step-D3w8or4a.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DB7n3xZ3.js";import"./useAnimationId-B6YM9eS-.js";import"./dataEntryStyles-CpiJPW2R.js";import"./ActivePoints-D37-7lx7.js";import"./Dot-DphKXAm8.js";import"./Symbols-BtHEm_In.js";import"./symbol-CYjg7WF2.js";import"./activeStyles-BybyUknK.js";import"./ErrorBarContext-BQT3zfSk.js";import"./SetGraphicalItem-BAic15dH.js";import"./useIsDotOffScreen-BjN8S2dC.js";import"./ActiveShapeUtils-BXoyLVpv.js";import"./useEffectiveDataKey-Cv0VucTn.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ye={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},xe=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,xe as __namedExportsOrder,ye as default};
