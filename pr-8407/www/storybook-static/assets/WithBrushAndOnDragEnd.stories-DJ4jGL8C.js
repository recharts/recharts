import{R as t}from"./iframe-DWikqvmp.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DTNGBHVI.js";import{B as p}from"./BarChart-BAmMUwr5.js";import{X as l}from"./XAxis-A2qswzEs.js";import{Y as h}from"./YAxis-DtKWdtWg.js";import{B as x}from"./Brush-dhTW8Irt.js";import{B as c}from"./Bar-Bf07HIdX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ClJ3kOxQ.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-UewDMam7.js";import"./index-DpnpWnJi.js";import"./index-txE16xgG.js";import"./RechartsWrapper-BuKqe1bu.js";import"./axisSelectors-DZj-33KK.js";import"./polarAxisSelectors-DAwbBHQ2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CX9D6-2W.js";import"./index-CxzLPvWJ.js";import"./index-oJHWqKnp.js";import"./renderedTicksSlice-CRAjagEd.js";import"./index-Bnte_b5g.js";import"./fillDefinitions-CbDasDhG.js";import"./CartesianChart-vEbMLi9z.js";import"./chartDataContext-BxqmzaHj.js";import"./CategoricalChart-D8T47uEZ.js";import"./CartesianAxis-DUGVrRdo.js";import"./Layer-vd2ArqB9.js";import"./Text-DE2WDKWu.js";import"./ZIndexLayer-Dl8-v2M1.js";import"./Label-CUnUZJzX.js";import"./types-DIDYRyH8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-YWzxg0X7.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B476fiNh.js";import"./useAnimationId-DB5S-xQy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-vYkIrlZq.js";import"./tooltipContext-BdLAD1CC.js";import"./ErrorBarContext-Df0aJK2F.js";import"./activeStyles-DrPRUpKO.js";import"./SetGraphicalItem-CwVOcWVL.js";import"./getZIndexFromUnknown-Cfx4cTST.js";import"./useEffectiveDataKey-Bl8AueY1.js";import"./useZoomAwareAnimation-zwK7HmdI.js";import"./omit-BEoH_8AR.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
