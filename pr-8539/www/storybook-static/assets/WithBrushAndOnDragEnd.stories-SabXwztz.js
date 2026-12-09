import{R as t}from"./iframe-kr0LkBgU.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-i2i9rpVo.js";import{B as p}from"./BarChart-CPvWI4Cr.js";import{X as l}from"./XAxis-Tn3qz8Zb.js";import{Y as h}from"./YAxis-Db-PfoKY.js";import{B as x}from"./Brush-3GR4n7nK.js";import{B as c}from"./Bar-DeKGE6Bb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Buqalxji.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D1t5hLeq.js";import"./index-DqvUgKFb.js";import"./index-CPMl80wu.js";import"./RechartsWrapper-U9wU2JCE.js";import"./axisSelectors-3phwB3pN.js";import"./polarAxisSelectors-DUvrwbdR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DkEbRUA_.js";import"./index-Cg7BdCv_.js";import"./renderedTicksSlice-By2_kCZt.js";import"./index-BR2kXp1w.js";import"./fillDefinitions-DA3rzRtw.js";import"./CartesianChart-Bm5qi5qr.js";import"./chartDataContext-CpfY5xRc.js";import"./CategoricalChart-9bIOSGhK.js";import"./CartesianAxis-CDok15Nj.js";import"./tags-1ets24TJ.js";import"./Layer-CELZ4qB5.js";import"./Text-ghtRXVrh.js";import"./ZIndexLayer-MnlitPsG.js";import"./Label-BCvaCb_C.js";import"./types-BC5h4g4S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D6MWseci.js";import"./Rectangle-DvzQD1tB.js";import"./useAnimationId-CfqiN5Uy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CJmg0nVs.js";import"./tooltipContext-B2gyj3KL.js";import"./ErrorBarContext-DfHuhb1q.js";import"./activeStyles-DhcrpzI1.js";import"./SetGraphicalItem-CJTbqdeI.js";import"./getZIndexFromUnknown-QZQJpmEP.js";import"./useEffectiveDataKey-DcCHiSsy.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
