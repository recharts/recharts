import{R as e}from"./iframe-GYZAJCjy.js";import{R as m}from"./zIndexSlice-DDeEH65x.js";import{C as s}from"./ComposedChart-Dzgk0B42.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-B9RXWm7F.js";import{X as f}from"./XAxis-BOeaPG5t.js";import{Y as l}from"./YAxis-EuzV_tlu.js";import{R as d}from"./ReferenceDot-D7bVIz8X.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Da3htUaD.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CaqhMuK-.js";import"./index-DcFHrK4-.js";import"./index-B5d7QCZw.js";import"./RechartsWrapper-D6F-pKT3.js";import"./axisSelectors-CjIMkMgf.js";import"./polarAxisSelectors-DCuEXnVn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DzZrch9d.js";import"./index-z_xvl1ou.js";import"./index-BaTDhg2E.js";import"./renderedTicksSlice-D2Ai9ffz.js";import"./index-DMqPkb5S.js";import"./fillDefinitions-DwyPz51y.js";import"./CartesianChart-DEqAeNQg.js";import"./chartDataContext-Do1ABkEB.js";import"./CategoricalChart-C-IKlHWP.js";import"./CartesianAxis-nKuXAsUs.js";import"./Layer-CsDDUWYp.js";import"./Text-B2wC1jWO.js";import"./ZIndexLayer-wLN2oukr.js";import"./Label-BAOm-EDk.js";import"./types-YCGbzonA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Dot-BmlUX1Vw.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
