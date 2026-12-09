import{R as e}from"./iframe-B4WfrjV5.js";import{R as s}from"./zIndexSlice-CWe5rCWv.js";import{C as p}from"./ComposedChart-SprGm_O2.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-qfg6y6TQ.js";import{X as d}from"./XAxis-B7_PHHZk.js";import{Y as l}from"./YAxis-B4-AHb-4.js";import{R as h}from"./ReferenceArea-BX0eypaF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CJmHMrgT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DHsH327o.js";import"./index-UNjRWFBI.js";import"./index-C9vhLp4N.js";import"./RechartsWrapper-CtpdI4G4.js";import"./axisSelectors-cvDb3B3g.js";import"./polarAxisSelectors-zvW0-rq8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-3Vg8AqYe.js";import"./index-B039vTyP.js";import"./renderedTicksSlice-Ci86WYqC.js";import"./index-D8qeFt8k.js";import"./fillDefinitions-BvevSOv6.js";import"./CartesianChart-C3ss0-gY.js";import"./chartDataContext-DNGGLmMS.js";import"./CategoricalChart-qbeU0GlY.js";import"./CartesianAxis-vTnq081W.js";import"./tags-1ets24TJ.js";import"./Layer-3wc27d0N.js";import"./Text-Dag8ZN0S.js";import"./ZIndexLayer-BwgFtwUe.js";import"./Label-5usoDu6Z.js";import"./types-BwUXfe61.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-9ghEYqAu.js";import"./useAnimationId-DbiIv3sy.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
