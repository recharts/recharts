import{R as t}from"./iframe-j5n-ak9P.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D2n8CObK.js";import{B as p}from"./BarChart-DHZnofco.js";import{X as l}from"./XAxis-dDi_e2KX.js";import{Y as h}from"./YAxis-BEi4Jyr9.js";import{B as x}from"./Brush-CmLDFdK9.js";import{B as c}from"./Bar-DnvKCEN-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvv4D0o9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CUW6cEsC.js";import"./index-DQcmNSVg.js";import"./index-8XruwyLN.js";import"./RechartsWrapper-Bs5QDBv3.js";import"./axisSelectors-Xt7VOpWZ.js";import"./viewport-8JQ8Fcij.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-z_Z7oGU5.js";import"./index-DWIrUoCq.js";import"./renderedTicksSlice-DApC_M6d.js";import"./index-D7termeg.js";import"./fillDefinitions-DrfLNtVO.js";import"./CartesianChart-Dop_GBHj.js";import"./chartDataContext-MXTVVFKB.js";import"./CategoricalChart-C74Foe9t.js";import"./CartesianAxis-BjYXU0ht.js";import"./tags-1ets24TJ.js";import"./Layer-C5OIJZfB.js";import"./Text-CzD7_MoZ.js";import"./ZIndexLayer-DESt4Aik.js";import"./Label-bLvmB8OI.js";import"./types-DZYYsXib.js";import"./getTicks-CsCby9YI.js";import"./zoomAnimationRegistry-B0UNVgVE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-QvpOgWxl.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CkFgg4qA.js";import"./Rectangle-3hjFU0y1.js";import"./useAnimationId-dkHgVeLE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-5eMEx_FC.js";import"./tooltipContext-DUmDujKf.js";import"./ErrorBarContext-BSzVMHeL.js";import"./activeRowSelectors-DtcoAm4P.js";import"./activeStyles-BDmvPcGm.js";import"./SetGraphicalItem-C1HkTZ6i.js";import"./useEffectiveDataKey-DK_apZri.js";import"./combineBarPosition-3TUphmd6.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
