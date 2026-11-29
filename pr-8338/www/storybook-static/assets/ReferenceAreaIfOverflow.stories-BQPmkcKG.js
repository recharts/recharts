import{R as e}from"./iframe-DfSnZvuz.js";import{R as s}from"./zIndexSlice-DurhdZTT.js";import{C as p}from"./ComposedChart-BFs9fa_1.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-DotKRFMR.js";import{X as d}from"./XAxis-OD8l1KYP.js";import{Y as l}from"./YAxis-DLWMwNMW.js";import{R as h}from"./ReferenceArea-DuhpbDlg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dvw24XjR.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BieXJFIZ.js";import"./index-BMXxWAp8.js";import"./index-CzLjO5NR.js";import"./RechartsWrapper-CJ2HrhZ4.js";import"./axisSelectors-D5wubfzI.js";import"./polarAxisSelectors-C0Yk5CNd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Q01JIjvs.js";import"./index-CcJVkiYx.js";import"./index-CGWrVlCd.js";import"./renderedTicksSlice-VvBzwVKH.js";import"./index-B9mWq4io.js";import"./fillDefinitions-X7OEgOmG.js";import"./CartesianChart-DzAxZRQI.js";import"./chartDataContext-C7yJWCEM.js";import"./CategoricalChart-BCsSt40e.js";import"./CartesianAxis-CBlfC8_C.js";import"./Layer-B-unh7Kl.js";import"./Text-BE5iEJF9.js";import"./ZIndexLayer-DtkhB6nX.js";import"./Label-3pb1MKpo.js";import"./types-Dn5bkPEL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Rectangle-BOspgjqG.js";import"./useAnimationId-7U84hqlj.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
