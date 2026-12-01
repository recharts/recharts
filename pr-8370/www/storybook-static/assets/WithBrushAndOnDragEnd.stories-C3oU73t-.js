import{R as t}from"./iframe-BVZQhDQb.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CvPFV0rE.js";import{B as p}from"./BarChart-DRXxZ5zo.js";import{X as l}from"./XAxis-CxqEoUs4.js";import{Y as h}from"./YAxis-ChnKI8H8.js";import{B as x}from"./Brush-Bi3uxkfY.js";import{B as c}from"./Bar-CIz1iPDu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIMNI2eS.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-G7AA5-HZ.js";import"./index-Z6N3ZeQa.js";import"./index-fpB_VrVG.js";import"./RechartsWrapper-ChWnDyRW.js";import"./axisSelectors-C4CRZ3K2.js";import"./polarAxisSelectors-CFBvK-jd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DoHiRESg.js";import"./index-D3f-t57o.js";import"./index-CQCfwvvM.js";import"./renderedTicksSlice-CiDT9x5W.js";import"./index-Dzg4iVTy.js";import"./fillDefinitions-BqkedMrU.js";import"./CartesianChart-Cn2kve4d.js";import"./chartDataContext-Cb6rHOKi.js";import"./CategoricalChart-BvORztFy.js";import"./CartesianAxis-D40kW6wB.js";import"./Layer-BGZuzTlK.js";import"./Text-us7rHdD6.js";import"./ZIndexLayer-Cuw0A80Z.js";import"./Label-DGHJNstg.js";import"./types-BvnuYHtS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-DR0xnuIu.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DYvew1M6.js";import"./useAnimationId-BDIrplxq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-U11X9-O8.js";import"./tooltipContext-B_Ox_1ct.js";import"./ErrorBarContext-bBn0NzwS.js";import"./activeStyles-1Veyb6Gh.js";import"./SetGraphicalItem-D9-QUsd-.js";import"./getZIndexFromUnknown-BO045fSS.js";import"./useEffectiveDataKey-CSWAQicP.js";import"./useZoomAwareAnimation-1kPjf9aD.js";import"./omit-CPOsOxY8.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
