import{R as e}from"./iframe-B4e8_k8Z.js";import{R as s}from"./zIndexSlice-CdlBxSeW.js";import{C as p}from"./ComposedChart-CHmLa6XG.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-BncJVt5C.js";import{X as d}from"./XAxis-BYsLajHC.js";import{Y as l}from"./YAxis-Dm54rH_o.js";import{R as h}from"./ReferenceArea-_nI1dOkl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgemFMKB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dhm7iTLn.js";import"./index-iIR_zHwd.js";import"./index-DpFMyQ87.js";import"./RechartsWrapper-CKHh1376.js";import"./axisSelectors-Br9S66F8.js";import"./polarAxisSelectors-6whLT6Mp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C5NX7GHh.js";import"./index-CcYi9a6Y.js";import"./index-D96XhJbk.js";import"./renderedTicksSlice-BCxo11J8.js";import"./index-D2WG-wpD.js";import"./fillDefinitions-D5qW5ZdU.js";import"./CartesianChart-HAClk8o5.js";import"./chartDataContext-CxatgtEH.js";import"./CategoricalChart-BE7flgFR.js";import"./CartesianAxis-CqyG1uVc.js";import"./Layer-Ba4bblTP.js";import"./Text-0crEHsOY.js";import"./ZIndexLayer-CBibagxX.js";import"./Label-DK8EA1j0.js";import"./types-efI9PxDn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Rectangle-DdgYYmhH.js";import"./useAnimationId-Dm8jPfkV.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
