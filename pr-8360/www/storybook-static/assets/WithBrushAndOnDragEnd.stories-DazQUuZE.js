import{R as t}from"./iframe-YO__gFVG.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Cf9o9RAU.js";import{B as p}from"./BarChart-DCyqyLl1.js";import{X as l}from"./XAxis-DwN_bcXv.js";import{Y as h}from"./YAxis-Du29HPWx.js";import{B as x}from"./Brush-DYt140RD.js";import{B as c}from"./Bar-fDAJXCCM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ClaMuBpj.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Bvw5gtqz.js";import"./index-DD0anKWK.js";import"./index-TwnMK0gz.js";import"./RechartsWrapper-DUYR-BE2.js";import"./axisSelectors-Cc8JJNDw.js";import"./polarAxisSelectors-C-Q1yNoD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D_xLVi33.js";import"./index-BzyuUfxA.js";import"./index-BlnV6Iw4.js";import"./renderedTicksSlice-DEevquxd.js";import"./index-BnvLAkiZ.js";import"./fillDefinitions-CTfJjxO_.js";import"./CartesianChart-BGnhN9MA.js";import"./chartDataContext-D66cWnFo.js";import"./CategoricalChart-MFZ5Dl1v.js";import"./CartesianAxis-B47BEavE.js";import"./Layer-Dk1VAaha.js";import"./Text-BD2HJFbk.js";import"./ZIndexLayer-BdYpuVK7.js";import"./Label-DplVvtsd.js";import"./types-uFHLFRBi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-BIG_wKsG.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DTbbYHiH.js";import"./useAnimationId-CpHsVcYn.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-O8tfyViN.js";import"./tooltipContext-BtdLIXzg.js";import"./ErrorBarContext-Ds-O_y7c.js";import"./activeStyles-BaMV93K9.js";import"./SetGraphicalItem-E9ZmCwq_.js";import"./getZIndexFromUnknown-DFkiidoz.js";import"./useEffectiveDataKey-DHKbT2hg.js";import"./omit-B5G1OfNn.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
