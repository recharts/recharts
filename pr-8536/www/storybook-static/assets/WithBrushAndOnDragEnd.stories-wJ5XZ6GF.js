import{R as t}from"./iframe-Cl8ahVzh.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-wGXXZMhr.js";import{B as p}from"./BarChart-CYTFp0dn.js";import{X as l}from"./XAxis-BBLH4e-N.js";import{Y as h}from"./YAxis-Bq1BCDR5.js";import{B as x}from"./Brush-BHxkof4R.js";import{B as c}from"./Bar-C7SkiSPS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dtt17sD1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DQmn9LHK.js";import"./index-0XSO-96B.js";import"./index-CuAgs42p.js";import"./RechartsWrapper-DrOP0iCy.js";import"./axisSelectors-BVR3MIK4.js";import"./polarAxisSelectors-D4evIT1j.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BZ0ysW9p.js";import"./index-J29_SwE5.js";import"./renderedTicksSlice-CNK9q0dq.js";import"./index-BI9YfXo3.js";import"./fillDefinitions-CozX01Ls.js";import"./CartesianChart-F1XMJloG.js";import"./chartDataContext-sSAGHY-O.js";import"./CategoricalChart-nyx6s0D7.js";import"./CartesianAxis-B6aMLmTU.js";import"./tags-1ets24TJ.js";import"./Layer-BdKtCQBN.js";import"./Text-Ne_6Fc6s.js";import"./ZIndexLayer-CSqe0lxP.js";import"./Label-CWVszOgI.js";import"./types-Cv2Rthn_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DXlfGFQS.js";import"./Rectangle-B6LPhNlz.js";import"./useAnimationId-kw2uBcLp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B0NxzrzT.js";import"./tooltipContext-C7YhiuRS.js";import"./ErrorBarContext-BCBEkvtq.js";import"./activeStyles-DP6MNN7L.js";import"./SetGraphicalItem-IxpxssEk.js";import"./getZIndexFromUnknown-yWO803oy.js";import"./useEffectiveDataKey-BBlWQMLo.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
