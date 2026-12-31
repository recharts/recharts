import{r as f,R as e}from"./iframe-DVHNH_9t.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CZB6yBTj.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DjKaxuLr.js";import{C as k}from"./ComposedChart-CH_17MTX.js";import{X as K}from"./XAxis-CuKxdN_P.js";import{L as v}from"./Legend-Bk-d77Cz.js";import{B as a}from"./Bar-vlFSJJ1V.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CArz_tjw.js";import"./get-DkFe6FfX.js";import"./Label-CBF_DNlt.js";import"./Text-57LUGmIy.js";import"./ZIndexLayer-BCa_z_yn.js";import"./index-DttaZbKy.js";import"./index-ourwjRFB.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BUUV-fzw.js";import"./redux-toolkit.esm-Dal9RDNK.js";import"./zoomAnimationRegistry-q9ChwoZM.js";import"./renderedTicksSlice-B75rcGpx.js";import"./index-CNMSNhvD.js";import"./index-BXYvuTJ-.js";import"./axisSelectors-O8bzzVMi.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CeQDHZRt.js";import"./tags-1ets24TJ.js";import"./Layer-lp1fsi48.js";import"./types-BJLW_rzL.js";import"./getTicks-CrM5znhP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-D5afEVSc.js";import"./index-BwessGsk.js";import"./fillDefinitions-DLjZ4D9_.js";import"./CartesianChart-CxSvN8VV.js";import"./chartDataContext-BkGaf-TV.js";import"./CategoricalChart-CJpY9W2a.js";import"./Symbols-DD-r6ro7.js";import"./symbol-CHbj-WqO.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BosyEFUi.js";import"./Rectangle-CV6ALixS.js";import"./useAnimationId-BKXvFxxC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CcPiBZik.js";import"./tooltipContext-DV69Mrm5.js";import"./ErrorBarContext-K_axYbiL.js";import"./activeRowSelectors-DKMqVXx6.js";import"./activeStyles-B0QJjdw1.js";import"./SetGraphicalItem-TVWNw0dQ.js";import"./getZIndexFromUnknown-ByKbie5J.js";import"./useEffectiveDataKey-DKysoTwp.js";import"./combineBarPosition-Bs4xkZEm.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Re as __namedExportsOrder,Le as default};
