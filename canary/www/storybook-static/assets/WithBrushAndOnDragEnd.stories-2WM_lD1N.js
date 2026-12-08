import{R as t}from"./iframe-B9m2Iz7A.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-FvTaWOHa.js";import{B as p}from"./BarChart-DGSjgnFE.js";import{X as l}from"./XAxis-DHnFj2y3.js";import{Y as h}from"./YAxis-CZCYkdZL.js";import{B as x}from"./Brush-BXmejEcx.js";import{B as c}from"./Bar-4KOxQIkx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BDvvGxIx.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-Wrs5NIoK.js";import"./index-bQKS3wQi.js";import"./index-g2AztlRL.js";import"./RechartsWrapper-BjxGvtn_.js";import"./axisSelectors-H5phqgna.js";import"./polarAxisSelectors-C47qH3gO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B0-wO70p.js";import"./index-DOBQCFAu.js";import"./renderedTicksSlice-NtNct4c1.js";import"./index-B-xpGHNj.js";import"./fillDefinitions-lSV3dAwh.js";import"./CartesianChart-DEmm_dBl.js";import"./chartDataContext-Z54YJtwd.js";import"./CategoricalChart--Ix8CiH-.js";import"./CartesianAxis-DXyh77bs.js";import"./Layer-B2dydQU4.js";import"./Text-qotCEX6s.js";import"./ZIndexLayer-DAyIWMeP.js";import"./Label-Bxc6jaDQ.js";import"./types-Ch8LlB0o.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-C5Mrx4-O.js";import"./Rectangle-0luha0lh.js";import"./useAnimationId-BX8efTy9.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-QxUZZH1N.js";import"./tooltipContext-Ctpljqg1.js";import"./ErrorBarContext-mSesIbVW.js";import"./activeStyles-DHVO37BV.js";import"./SetGraphicalItem-BevHar7t.js";import"./getZIndexFromUnknown-DINjARGP.js";import"./useEffectiveDataKey-fZjEMFyq.js";import"./useZoomAwareAnimation-D-BPdXGE.js";import"./omit-eUmhVroZ.js";import"./isArguments-CkKDNr1L.js";import"./toFinite-C8RTRdg6.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
