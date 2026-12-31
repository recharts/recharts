import{R as t}from"./iframe-Bow5URDp.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-4LtEBL3G.js";import{B as p}from"./BarChart-PAig-nPr.js";import{X as l}from"./XAxis-p52gaetf.js";import{Y as h}from"./YAxis-Bg7UY89T.js";import{B as x}from"./Brush-CD9bhncp.js";import{B as c}from"./Bar-BCaCBk9n.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Opb9jdW2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-AYy3LSko.js";import"./index-CBRkud_o.js";import"./index-BXc8X2xP.js";import"./RechartsWrapper-CxTpru01.js";import"./axisSelectors-GhFqvxCH.js";import"./viewport-G0s3x76o.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-xLH10JPE.js";import"./index-DrTZG2Lp.js";import"./renderedTicksSlice-DxGJelBB.js";import"./index-BTD9yWSb.js";import"./fillDefinitions-aX1GEwqr.js";import"./CartesianChart-FdqIztZG.js";import"./chartDataContext-kdnKOsIq.js";import"./CategoricalChart-gsKXuRHX.js";import"./CartesianAxis-COgq7PRg.js";import"./tags-1ets24TJ.js";import"./Layer-b_A2lUDj.js";import"./Text-CQXbbK7g.js";import"./ZIndexLayer-B__Yo06c.js";import"./Label-iWtLBzh8.js";import"./types-B-zyuK0O.js";import"./getTicks-BTRSiWZT.js";import"./zoomAnimationRegistry-DNVT_S_f.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-DtCeKhji.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DkRB6ob1.js";import"./Rectangle-xkXJdxO3.js";import"./useAnimationId-CiHz7TpG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C9DHHh8u.js";import"./tooltipContext-DOCRICWG.js";import"./ErrorBarContext-CTxNIblY.js";import"./activeRowSelectors-DM0fTjGM.js";import"./activeStyles-CL6yLh77.js";import"./SetGraphicalItem-Dko9zOoL.js";import"./useEffectiveDataKey-CMTcyPXo.js";import"./combineBarPosition-BRkXr8KL.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ct as __namedExportsOrder,xt as default};
