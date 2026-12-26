import{R as e}from"./iframe-DviogMKB.js";import{R as m}from"./zIndexSlice-CIQJZycG.js";import{C as s}from"./ComposedChart-CWJLix_O.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CYnIwgXG.js";import{X as f}from"./XAxis-CyqMskJ2.js";import{Y as l}from"./YAxis-tD2IcDN6.js";import{R as d}from"./ReferenceDot-DvY1waB-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRcSfUcr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-IfQmV3ys.js";import"./index-B7dkNW4a.js";import"./index-Cng6wJLI.js";import"./RechartsWrapper-CZC8uJbT.js";import"./axisSelectors-DUPglXWe.js";import"./polarAxisSelectors-Crytrz71.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DUNSEfKz.js";import"./index-Du-miC6E.js";import"./renderedTicksSlice-CppX5BDg.js";import"./index-B3AWg-XH.js";import"./fillDefinitions-CviWQqjX.js";import"./CartesianChart-B0OOKbgd.js";import"./chartDataContext-LrpNzvr0.js";import"./CategoricalChart-CIZZj6vw.js";import"./CartesianAxis-BYIFZmGs.js";import"./tags-1ets24TJ.js";import"./Layer-Uwi-NTLv.js";import"./Text-BEYxoemc.js";import"./ZIndexLayer-DlYBvHZG.js";import"./Label-FBpnB7C9.js";import"./types-s-_U5DNB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-BjdQ2oVt.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
