import{r as f,R as e}from"./iframe-ByZRKe2t.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-ClKdpPPX.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BI763qeY.js";import{C as k}from"./ComposedChart-DTkveEUl.js";import{X as K}from"./XAxis-ia2Vx7qP.js";import{L as v}from"./Legend-GG90I1z4.js";import{B as a}from"./Bar-B6hlBs3L.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DzJe5H0G.js";import"./get-DkFe6FfX.js";import"./Label-slJTpkZW.js";import"./Text-BZRbid5O.js";import"./ZIndexLayer-Cr1cPCjx.js";import"./index-CVpX0tUM.js";import"./index-DnUNRZTF.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-ZEgbgYoS.js";import"./redux-toolkit.esm-BonSsmvG.js";import"./zoomAnimationRegistry-Jfqeb_9O.js";import"./renderedTicksSlice-BlRDP4sW.js";import"./index-CvQmq-62.js";import"./index-DMqk9Ude.js";import"./axisSelectors-_X81CmoR.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-5zfA59SD.js";import"./tags-1ets24TJ.js";import"./Layer-BvF49DIU.js";import"./types-KOVht2dx.js";import"./getTicks-Dp7ydBjM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C_LVT2Dw.js";import"./index-CtKVFtXY.js";import"./fillDefinitions-PBnQ_QdS.js";import"./CartesianChart-CuWjXuhH.js";import"./chartDataContext-Cu69_zy9.js";import"./CategoricalChart-DO7Anvfd.js";import"./Symbols-HOdev2to.js";import"./symbol-DGb7d8nr.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-pDBEJZNW.js";import"./Rectangle-QQQE_Mjy.js";import"./useAnimationId-U8vWybuk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DCDWshdd.js";import"./tooltipContext-C35xLA1j.js";import"./ErrorBarContext-DTHdi8rn.js";import"./activeRowSelectors-33qTZBq4.js";import"./activeStyles-CxywsuGm.js";import"./SetGraphicalItem-DAZGnv-c.js";import"./getZIndexFromUnknown-DvnZLcnL.js";import"./useEffectiveDataKey-BC966VES.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
