import{R as t}from"./iframe-CxxKI_vE.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-B3x-GMNU.js";import{B as p}from"./BarChart-Csa9gLbN.js";import{X as l}from"./XAxis-DPUFoVFM.js";import{Y as h}from"./YAxis-CPz6Ye9M.js";import{B as x}from"./Brush-Df9H2Fxt.js";import{B as c}from"./Bar-BXZ7OULt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdWfaGo8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D_6We1WT.js";import"./index-BFXyzy6E.js";import"./index-CBo0_-UO.js";import"./RechartsWrapper-53XTqX1c.js";import"./axisSelectors-gFtuZuPz.js";import"./polarAxisSelectors-m7mGXrox.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CpBjuRnO.js";import"./index-BKp-g8Si.js";import"./renderedTicksSlice-j_BE-NCT.js";import"./index-wkQ9DorS.js";import"./fillDefinitions-B_m0v1by.js";import"./CartesianChart-Cf-B-t_J.js";import"./chartDataContext-CRRnZgkg.js";import"./CategoricalChart-BrT7p9EQ.js";import"./CartesianAxis-QuojV2CP.js";import"./tags-1ets24TJ.js";import"./Layer-Biv6MuJD.js";import"./Text-jIvPJ9SX.js";import"./ZIndexLayer-Cw0ERWQc.js";import"./Label-BClXFDzS.js";import"./types-C5FEuamj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BE8KM2Ts.js";import"./Rectangle-CBa8RNN6.js";import"./useAnimationId-BME38BFz.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Lplzo8Hn.js";import"./tooltipContext-BIU0qJhH.js";import"./ErrorBarContext-DnUxO9Pd.js";import"./activeStyles-DKaGy7q1.js";import"./SetGraphicalItem-DtaoZvoV.js";import"./getZIndexFromUnknown-CyMwYymN.js";import"./useEffectiveDataKey-DlzBWNwf.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
