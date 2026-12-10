import{R as e}from"./iframe-DS1fZYF6.js";import{R as m}from"./zIndexSlice-BeXbZeGj.js";import{C as s}from"./ComposedChart-DEDXnAxQ.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CsTR51p2.js";import{X as f}from"./XAxis-B71-i0lc.js";import{Y as l}from"./YAxis-DSt__zlr.js";import{R as d}from"./ReferenceDot-07epCvJ-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOxrhL6E.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CyU3hPm5.js";import"./index-BN-r06z_.js";import"./index-BxwMzujP.js";import"./RechartsWrapper-CJU5Czwl.js";import"./axisSelectors-BQOheo3c.js";import"./polarAxisSelectors-DY-bnukm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BZ2PwgYA.js";import"./index-5sGqD_Pr.js";import"./renderedTicksSlice-BofJolw5.js";import"./index-DA1kX8uz.js";import"./fillDefinitions-ByTqjnTx.js";import"./CartesianChart-BLWRgeD2.js";import"./chartDataContext-DuhrhVf8.js";import"./CategoricalChart-l2tQF27M.js";import"./CartesianAxis-CZ4zlsyU.js";import"./tags-1ets24TJ.js";import"./Layer-DqkZtvEx.js";import"./Text-OtWBymkd.js";import"./ZIndexLayer-DO6K1oZd.js";import"./Label--l1UIQ2J.js";import"./types-B6ZDUSVk.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-R64criRa.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
