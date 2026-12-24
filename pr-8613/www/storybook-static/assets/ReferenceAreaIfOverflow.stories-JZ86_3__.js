import{R as e}from"./iframe-B-4lIUrX.js";import{R as s}from"./zIndexSlice-M3abd5QA.js";import{C as p}from"./ComposedChart-Cm2T4QlM.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-y0dVWwzX.js";import{X as d}from"./XAxis-DlOj5n5D.js";import{Y as l}from"./YAxis-ByGHuqL9.js";import{R as h}from"./ReferenceArea-UKyDBRcH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-6xMyq9DV.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dd4fRZRk.js";import"./index-D5lg4aPn.js";import"./index-DDweXulz.js";import"./RechartsWrapper-C6bUg9Wi.js";import"./axisSelectors-CfC0eKom.js";import"./polarAxisSelectors-BGXI3EQU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DMQkhi2g.js";import"./index-Ds9bTVCl.js";import"./renderedTicksSlice-DHoG2SEW.js";import"./index--0jv5TQJ.js";import"./fillDefinitions-Ba8Eezka.js";import"./CartesianChart-Boc3hsoe.js";import"./chartDataContext-BiBaMssL.js";import"./CategoricalChart-Bi2IhGDQ.js";import"./CartesianAxis-B43_A_rf.js";import"./tags-1ets24TJ.js";import"./Layer-0PaCePYi.js";import"./Text-CpGl_oOM.js";import"./ZIndexLayer-CnoJRpAl.js";import"./Label-_bk5rHho.js";import"./types-C6eHMWrO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-DMracUUN.js";import"./useAnimationId-C_ZVV1jx.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
