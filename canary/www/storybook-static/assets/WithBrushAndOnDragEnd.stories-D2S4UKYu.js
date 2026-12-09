import{R as t}from"./iframe-DQOAmXcU.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BHxdG0eD.js";import{B as p}from"./BarChart-CxQeTW68.js";import{X as l}from"./XAxis-BrWJJEch.js";import{Y as h}from"./YAxis-CB9GEo66.js";import{B as x}from"./Brush-CdwBAhGc.js";import{B as c}from"./Bar-CRwLDMJh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B36aOpjU.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DHi559Pz.js";import"./index-Bzs-kuJs.js";import"./index-DCeX_EH2.js";import"./RechartsWrapper-BEWF1752.js";import"./axisSelectors-BT-_KfjJ.js";import"./polarAxisSelectors-pHCjWMvw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BRZIKywi.js";import"./index-Bn8UlDe2.js";import"./renderedTicksSlice-Nls2OtQr.js";import"./index-FMe3nULd.js";import"./fillDefinitions-CQt3Rc5G.js";import"./CartesianChart-0sc2YReA.js";import"./chartDataContext-CMgHhmbr.js";import"./CategoricalChart-BuZJy4dw.js";import"./CartesianAxis-BD7qqN2e.js";import"./tags-1ets24TJ.js";import"./Layer-BIWco3kD.js";import"./Text-Bl7kUhCJ.js";import"./ZIndexLayer-Bdn-CnyY.js";import"./Label-D0fHQ6cG.js";import"./types-BOdBD7e1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CQC13_2Y.js";import"./Rectangle-D4XI6_r-.js";import"./useAnimationId-D9ahEs-A.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BFGOqC07.js";import"./tooltipContext-CV-2ck8B.js";import"./ErrorBarContext-CsSCJ5oZ.js";import"./activeStyles-DLfxCB_O.js";import"./SetGraphicalItem-DcgUhPHu.js";import"./getZIndexFromUnknown-DKh2heH2.js";import"./useEffectiveDataKey-BOhWbaMf.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
