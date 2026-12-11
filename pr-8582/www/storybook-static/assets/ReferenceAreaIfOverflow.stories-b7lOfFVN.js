import{R as e}from"./iframe-D8-NoLfA.js";import{R as s}from"./zIndexSlice-D4UYHgTK.js";import{C as p}from"./ComposedChart-CFBD4ikw.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-PY3444ub.js";import{X as d}from"./XAxis-B5nJnFsU.js";import{Y as l}from"./YAxis-6JxQn51X.js";import{R as h}from"./ReferenceArea-9zLtSYH7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BPQNM_lT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bh6FWz6K.js";import"./index-CKP0M0WH.js";import"./index-BMEe_Jbl.js";import"./RechartsWrapper-t6vWDGyW.js";import"./axisSelectors-v64iLs1f.js";import"./polarAxisSelectors-Bz-ZjeEH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CSH26sAu.js";import"./index-Dd1ew0UR.js";import"./renderedTicksSlice-DykF-zBD.js";import"./index-JGaH97ss.js";import"./fillDefinitions-EJ1t1JN2.js";import"./CartesianChart-BmbO6eiD.js";import"./chartDataContext-TZ7X9j7T.js";import"./CategoricalChart-D_EBsSjI.js";import"./CartesianAxis-CxAQQbqB.js";import"./tags-1ets24TJ.js";import"./Layer-DlLwf0vl.js";import"./Text-Bot-ypy3.js";import"./ZIndexLayer-C2cgjmhu.js";import"./Label-GSNzgST3.js";import"./types-DdtgXTNE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-4MysyZ6j.js";import"./useAnimationId-Cs7BJOBV.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
