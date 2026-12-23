import{R as e}from"./iframe-BKbzpc9F.js";import{R as m}from"./zIndexSlice-whSzxLuy.js";import{C as s}from"./ComposedChart-BQdhAsyL.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BPJFqxwv.js";import{X as f}from"./XAxis-DcJx7B7q.js";import{Y as l}from"./YAxis-BVumdnyZ.js";import{R as d}from"./ReferenceDot-D-CHrnC2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BhzQLT97.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B63v5tK6.js";import"./index-DZH3ERku.js";import"./index-B4D3SGAq.js";import"./RechartsWrapper-DmdrEyUY.js";import"./axisSelectors-zXyD4Hry.js";import"./polarAxisSelectors-B9XmhM5D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CKeBO3Zh.js";import"./index-cufGirDL.js";import"./renderedTicksSlice-D7T-ckGs.js";import"./index-DVNcEziL.js";import"./fillDefinitions-DP-IIanh.js";import"./CartesianChart-B6UpJCKi.js";import"./chartDataContext-BfzHPWfm.js";import"./CategoricalChart-CAdKp0SV.js";import"./CartesianAxis-DxPBZBK-.js";import"./tags-1ets24TJ.js";import"./Layer-LqrRcF8c.js";import"./Text-DrxIdZGX.js";import"./ZIndexLayer-DqVfkzfH.js";import"./Label-CwqB9uS2.js";import"./types-CQGbymIq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-D7OTV4T4.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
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
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
