import{R as e}from"./iframe-DQOAmXcU.js";import{R as m}from"./zIndexSlice-BHxdG0eD.js";import{C as s}from"./ComposedChart-CdDtI23-.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DOBfZFQb.js";import{X as f}from"./XAxis-BrWJJEch.js";import{Y as l}from"./YAxis-CB9GEo66.js";import{R as d}from"./ReferenceDot-BBTXLWLN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B36aOpjU.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DHi559Pz.js";import"./index-Bzs-kuJs.js";import"./index-DCeX_EH2.js";import"./RechartsWrapper-BEWF1752.js";import"./axisSelectors-BT-_KfjJ.js";import"./polarAxisSelectors-pHCjWMvw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BRZIKywi.js";import"./index-Bn8UlDe2.js";import"./renderedTicksSlice-Nls2OtQr.js";import"./index-FMe3nULd.js";import"./fillDefinitions-CQt3Rc5G.js";import"./CartesianChart-0sc2YReA.js";import"./chartDataContext-CMgHhmbr.js";import"./CategoricalChart-BuZJy4dw.js";import"./CartesianAxis-BD7qqN2e.js";import"./tags-1ets24TJ.js";import"./Layer-BIWco3kD.js";import"./Text-Bl7kUhCJ.js";import"./ZIndexLayer-Bdn-CnyY.js";import"./Label-D0fHQ6cG.js";import"./types-BOdBD7e1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-B0H0K0ZE.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
