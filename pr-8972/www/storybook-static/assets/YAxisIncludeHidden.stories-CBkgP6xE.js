import{r as f,R as e}from"./iframe-CuNSiuYt.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BZkq0ljo.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Cc7xggiV.js";import{C as k}from"./ComposedChart-CKKqLtIA.js";import{X as K}from"./XAxis-COz_3JiT.js";import{L as v}from"./Legend-DRYaZWqE.js";import{B as a}from"./Bar-WeJVPU4w.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C9MEJZTJ.js";import"./get-DkFe6FfX.js";import"./Label-DC2hEzNi.js";import"./Text-DFWz2ifN.js";import"./ZIndexLayer-KUGrHpSc.js";import"./index-DpSgKF8g.js";import"./index-D1uoICac.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-uVLi2Now.js";import"./redux-toolkit.esm-YkPLmGyQ.js";import"./zoomAnimationRegistry-DNBrsMIi.js";import"./renderedTicksSlice-BrukPISm.js";import"./index-C3WnY3HV.js";import"./index-9PdHD_QD.js";import"./axisSelectors-BqyPZ_B5.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-982ujUMh.js";import"./tags-1ets24TJ.js";import"./Layer-AHpcJDok.js";import"./types-D_ggksNf.js";import"./getTicks-DywpXqrP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C_ZEtyMR.js";import"./index-0jC2nm-o.js";import"./fillDefinitions-CQ8G3OJb.js";import"./CartesianChart-MPXcqJ1y.js";import"./chartDataContext-ADO8M4Mx.js";import"./CategoricalChart-DSD3K0Mv.js";import"./Symbols-B6nhh0zp.js";import"./symbol-D8GUTbHh.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CytFVv5c.js";import"./Rectangle-DE7_fkHa.js";import"./useAnimationId-CMqlFmYP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CTbaohPi.js";import"./tooltipContext-De-ZTvOT.js";import"./ErrorBarContext-B9SAivO4.js";import"./activeRowSelectors-DW820hYM.js";import"./activeStyles-DMv41OrZ.js";import"./SetGraphicalItem-DEFY0Z6Q.js";import"./getZIndexFromUnknown-BrjTbRBt.js";import"./useEffectiveDataKey-CzoCNsW1.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
