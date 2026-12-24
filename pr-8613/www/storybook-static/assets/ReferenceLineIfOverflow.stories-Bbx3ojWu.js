import{R as e}from"./iframe-B-4lIUrX.js";import{R as a}from"./zIndexSlice-M3abd5QA.js";import{C as p}from"./ComposedChart-Cm2T4QlM.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-y0dVWwzX.js";import{X as f}from"./XAxis-DlOj5n5D.js";import{Y as l}from"./YAxis-ByGHuqL9.js";import{L as d}from"./Line-D1s3ZQQB.js";import{R as h}from"./ReferenceLine-BAMy0xDo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-6xMyq9DV.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dd4fRZRk.js";import"./index-D5lg4aPn.js";import"./index-DDweXulz.js";import"./RechartsWrapper-C6bUg9Wi.js";import"./axisSelectors-CfC0eKom.js";import"./polarAxisSelectors-BGXI3EQU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DMQkhi2g.js";import"./index-Ds9bTVCl.js";import"./renderedTicksSlice-DHoG2SEW.js";import"./index--0jv5TQJ.js";import"./fillDefinitions-Ba8Eezka.js";import"./CartesianChart-Boc3hsoe.js";import"./chartDataContext-BiBaMssL.js";import"./CategoricalChart-Bi2IhGDQ.js";import"./CartesianAxis-B43_A_rf.js";import"./tags-1ets24TJ.js";import"./Layer-0PaCePYi.js";import"./Text-CpGl_oOM.js";import"./ZIndexLayer-CnoJRpAl.js";import"./Label-_bk5rHho.js";import"./types-C6eHMWrO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-DW1O3LE6.js";import"./dataEntryStyles-z7w60sx5.js";import"./Curve-C8eq7SFx.js";import"./step-B9nJPSv5.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C_ZVV1jx.js";import"./ActivePoints-Cnrv2fD1.js";import"./Dot-DXWSv9Fu.js";import"./Symbols-ruvq7Dd4.js";import"./symbol-C2nsMsV3.js";import"./activeStyles-CYHXuh49.js";import"./ErrorBarContext-DAGpRBB3.js";import"./SetGraphicalItem-BzDkjmK2.js";import"./ActiveShapeUtils-DVoMolNB.js";import"./useEffectiveDataKey-bOGLaZ_Q.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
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
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
