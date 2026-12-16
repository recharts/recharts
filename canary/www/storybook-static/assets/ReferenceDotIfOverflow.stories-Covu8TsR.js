import{R as e}from"./iframe-BIhbIIO3.js";import{R as m}from"./zIndexSlice-K47-P8dZ.js";import{C as s}from"./ComposedChart-CXLfpl9s.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-B3-S7lMt.js";import{X as f}from"./XAxis-BdLGtB_M.js";import{Y as l}from"./YAxis-CPf8e2EP.js";import{R as d}from"./ReferenceDot-CzibYRVc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWmQZNrv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B90ydxYX.js";import"./index-C-qtlBRV.js";import"./index-Bdt5goKR.js";import"./RechartsWrapper-Bk4tSFUi.js";import"./axisSelectors-VVXvaH2V.js";import"./polarAxisSelectors-Cfc7Lsrm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-O2M0RtZP.js";import"./index-ARnUtcwK.js";import"./renderedTicksSlice-B6krMquY.js";import"./index-B4iZSpQo.js";import"./fillDefinitions-wWdzyFCn.js";import"./CartesianChart-CxFW__ov.js";import"./chartDataContext-Bj5QoBPw.js";import"./CategoricalChart-Dd9Rh9JI.js";import"./CartesianAxis-D3J1TIz6.js";import"./tags-1ets24TJ.js";import"./Layer-Dbsvg8Tr.js";import"./Text-DWrrVuzo.js";import"./ZIndexLayer-B_2WS7je.js";import"./Label-D3wp83bo.js";import"./types-BoCec363.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-BkXMaDyA.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
