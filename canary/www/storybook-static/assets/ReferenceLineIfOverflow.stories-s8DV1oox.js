import{R as e}from"./iframe-Bow5URDp.js";import{R as a}from"./zIndexSlice-4LtEBL3G.js";import{C as p}from"./ComposedChart-Bx_7FYy5.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-B1Hbf1yZ.js";import{X as f}from"./XAxis-p52gaetf.js";import{Y as l}from"./YAxis-Bg7UY89T.js";import{L as d}from"./Line-Djsm_MnY.js";import{R as h}from"./ReferenceLine-DeaYwPwO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Opb9jdW2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-AYy3LSko.js";import"./index-CBRkud_o.js";import"./index-BXc8X2xP.js";import"./RechartsWrapper-CxTpru01.js";import"./axisSelectors-GhFqvxCH.js";import"./viewport-G0s3x76o.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-xLH10JPE.js";import"./index-DrTZG2Lp.js";import"./renderedTicksSlice-DxGJelBB.js";import"./index-BTD9yWSb.js";import"./fillDefinitions-aX1GEwqr.js";import"./CartesianChart-FdqIztZG.js";import"./chartDataContext-kdnKOsIq.js";import"./CategoricalChart-gsKXuRHX.js";import"./getTicks-BTRSiWZT.js";import"./Text-CQXbbK7g.js";import"./ZIndexLayer-B__Yo06c.js";import"./CartesianAxis-COgq7PRg.js";import"./tags-1ets24TJ.js";import"./Layer-b_A2lUDj.js";import"./Label-iWtLBzh8.js";import"./types-B-zyuK0O.js";import"./zoomAnimationRegistry-DNVT_S_f.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-DI8OE1dR.js";import"./step-D9p56-6E.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CiHz7TpG.js";import"./dataEntryStyles-DkRB6ob1.js";import"./ActivePoints-Bd906jlr.js";import"./Dot-CkCLzXFD.js";import"./Symbols-D5fAjuXq.js";import"./symbol-CVD5Na8X.js";import"./activeStyles-CL6yLh77.js";import"./ErrorBarContext-CTxNIblY.js";import"./SetGraphicalItem-Dko9zOoL.js";import"./useIsDotOffScreen-DJLqHkt5.js";import"./ActiveShapeUtils-C9DHHh8u.js";import"./useEffectiveDataKey-CMTcyPXo.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,ue as __namedExportsOrder,xe as default};
