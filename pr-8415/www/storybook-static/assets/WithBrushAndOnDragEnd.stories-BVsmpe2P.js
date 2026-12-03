import{R as t}from"./iframe-YES2Ckz3.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C5d_cOtr.js";import{B as p}from"./BarChart-Kj9YNqmK.js";import{X as l}from"./XAxis-D5ToUURY.js";import{Y as h}from"./YAxis-Tl6FPEN-.js";import{B as x}from"./Brush-mLLxsmln.js";import{B as c}from"./Bar-Bml7Axlg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-2GmAlAKa.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DQJpilqE.js";import"./index-0mbndSKq.js";import"./index-Bbc2dnkx.js";import"./RechartsWrapper-I1DhdpQj.js";import"./axisSelectors-DUTGQ1iL.js";import"./polarAxisSelectors-Dg0UIG7h.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bv6kkPpe.js";import"./index-B1I4JYMt.js";import"./index-BgHyqKbf.js";import"./renderedTicksSlice-B6ecnPoX.js";import"./index-DHILt8A8.js";import"./fillDefinitions-C4EKro_k.js";import"./CartesianChart-clapyJz8.js";import"./chartDataContext-NkinOLo6.js";import"./CategoricalChart-BNX_4yzd.js";import"./CartesianAxis-CypXyGaK.js";import"./Layer-BF9H629b.js";import"./Text-s3P3s4ya.js";import"./ZIndexLayer-CsNWDCff.js";import"./Label-kUxlwAH4.js";import"./types-CuouPOH9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-Brzb6BmP.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B6G-BIdG.js";import"./useAnimationId-3zORUpbE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CoDkLHPZ.js";import"./tooltipContext-moIMANfB.js";import"./ErrorBarContext-DcUzibLm.js";import"./activeStyles-DAi2um31.js";import"./SetGraphicalItem-D5kETFZy.js";import"./getZIndexFromUnknown-CxsH_gCX.js";import"./useEffectiveDataKey-DF_6F6w4.js";import"./useZoomAwareAnimation-zO9XGZHR.js";import"./omit-B4BczW2L.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
