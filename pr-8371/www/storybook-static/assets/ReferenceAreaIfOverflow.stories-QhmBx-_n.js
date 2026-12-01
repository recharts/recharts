import{R as e}from"./iframe-u1xCTAW2.js";import{R as s}from"./zIndexSlice-BuBApvkl.js";import{C as p}from"./ComposedChart-DADK0PYi.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-CIVhWZM1.js";import{X as d}from"./XAxis-DtuVrTc_.js";import{Y as l}from"./YAxis-DONpnTyB.js";import{R as h}from"./ReferenceArea-2_x5DMNk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw7JMETi.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BgVjGbC9.js";import"./index-Cg0cU_uw.js";import"./index-C6DwbUyl.js";import"./RechartsWrapper-DwrQi-1d.js";import"./axisSelectors-Bp7MKrku.js";import"./polarAxisSelectors-DPnnWi84.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BOsEBQmo.js";import"./index-RzvIT3DF.js";import"./index-92KwmuRc.js";import"./renderedTicksSlice-CsT9hj6E.js";import"./index-BGvo_Mkz.js";import"./fillDefinitions-qbJJd4kg.js";import"./CartesianChart-B-KwrFm1.js";import"./chartDataContext-ClF65Mmp.js";import"./CategoricalChart-y76Q3jeo.js";import"./CartesianAxis-Mj97baEt.js";import"./Layer-CaQKJFkG.js";import"./Text-CWLns9Dt.js";import"./ZIndexLayer-Do12BoKr.js";import"./Label-CxV6AjGt.js";import"./types-CUKKA6L7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Rectangle-B00gqT_C.js";import"./useAnimationId-BTQzrLH6.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
