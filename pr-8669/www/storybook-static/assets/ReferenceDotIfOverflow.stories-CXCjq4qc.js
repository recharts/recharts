import{R as e}from"./iframe-Dtz36kF9.js";import{R as m}from"./zIndexSlice-C95KQRU9.js";import{C as s}from"./ComposedChart-Burfiz0m.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BlbQkT33.js";import{X as f}from"./XAxis-B-xvXGUK.js";import{Y as l}from"./YAxis-Bd7oftid.js";import{R as d}from"./ReferenceDot-Bnjncp5i.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cucm-EkH.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbcOLvSI.js";import"./index-DxzK5kKc.js";import"./index-CGMuCvrm.js";import"./RechartsWrapper-C7riDdME.js";import"./axisSelectors-C2UrAbNp.js";import"./polarAxisSelectors-DtRZKdV4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CgLK5BIJ.js";import"./index-CYFAlnbt.js";import"./renderedTicksSlice-C4kerW9b.js";import"./index-B7qSlXhu.js";import"./fillDefinitions-Br0PgZNB.js";import"./CartesianChart-BsVR-XR0.js";import"./chartDataContext-EcUnH2md.js";import"./CategoricalChart-DQhNKaaE.js";import"./CartesianAxis-CRok0_r_.js";import"./tags-1ets24TJ.js";import"./Layer-Bl7Z3srU.js";import"./Text-Dq0qmzea.js";import"./ZIndexLayer-C3b1odwG.js";import"./Label-D07Ib0Ee.js";import"./types-CoLVgk8-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-B-LHTQCm.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
