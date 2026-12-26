import{r as f,R as e}from"./iframe-yAMwKFAL.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BySvucSa.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-0O1khizf.js";import{C as k}from"./ComposedChart-DQHHJrNA.js";import{X as K}from"./XAxis-C7fIxb3S.js";import{L as v}from"./Legend-QG0BMDNR.js";import{B as a}from"./Bar-Bdm2k6bC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BsQDtgdr.js";import"./get-DkFe6FfX.js";import"./Label-Dvm2sYkh.js";import"./Text-JqCGxyFX.js";import"./ZIndexLayer-Cw5UDhAM.js";import"./index-DbK1kh0x.js";import"./index-2o_a8RvH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-sTuksrXG.js";import"./redux-toolkit.esm-S-JQ95vU.js";import"./axisSelectors-B-ucrrh5.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Dwv4Knue.js";import"./tags-1ets24TJ.js";import"./Layer-DlB3ubue.js";import"./types-D2ICZOA2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-6prZkBPI.js";import"./index-Caj-8mkI.js";import"./index-4cNXvez4.js";import"./RechartsWrapper-BqBODq4w.js";import"./index-BQwGApNX.js";import"./fillDefinitions-BdeChNG4.js";import"./CartesianChart-BOonDnhg.js";import"./chartDataContext-CNF4Rmtv.js";import"./CategoricalChart-C5LYTVub.js";import"./Symbols-D_4P5wSJ.js";import"./symbol-B88LoLOR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C9gy5_-S.js";import"./Rectangle-CiljG891.js";import"./useAnimationId-DkqtBH4C.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bk5ckile.js";import"./tooltipContext-tADayLM9.js";import"./ErrorBarContext-BNA2tIdv.js";import"./activeRowSelectors-DQJzhNLp.js";import"./activeStyles-BK2toEUx.js";import"./SetGraphicalItem-DDTA3TVP.js";import"./getZIndexFromUnknown-DTSSruvL.js";import"./useEffectiveDataKey-DiJU7Xc-.js";import"./zoomAnimationRegistry-v0bt0Zqb.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
