import{R as e}from"./iframe-Dtz36kF9.js";import{R as s}from"./zIndexSlice-C95KQRU9.js";import{C as p}from"./ComposedChart-Burfiz0m.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-BlbQkT33.js";import{X as d}from"./XAxis-B-xvXGUK.js";import{Y as l}from"./YAxis-Bd7oftid.js";import{R as h}from"./ReferenceArea-B9Q-2fBn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cucm-EkH.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbcOLvSI.js";import"./index-DxzK5kKc.js";import"./index-CGMuCvrm.js";import"./RechartsWrapper-C7riDdME.js";import"./axisSelectors-C2UrAbNp.js";import"./polarAxisSelectors-DtRZKdV4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CgLK5BIJ.js";import"./index-CYFAlnbt.js";import"./renderedTicksSlice-C4kerW9b.js";import"./index-B7qSlXhu.js";import"./fillDefinitions-Br0PgZNB.js";import"./CartesianChart-BsVR-XR0.js";import"./chartDataContext-EcUnH2md.js";import"./CategoricalChart-DQhNKaaE.js";import"./CartesianAxis-CRok0_r_.js";import"./tags-1ets24TJ.js";import"./Layer-Bl7Z3srU.js";import"./Text-Dq0qmzea.js";import"./ZIndexLayer-C3b1odwG.js";import"./Label-D07Ib0Ee.js";import"./types-CoLVgk8-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-DWC32nDm.js";import"./useAnimationId-D_fR_hfZ.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
