import{r as f,R as e}from"./iframe-Ci0SbxL1.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DrfK8opl.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dc5NTPb-.js";import{C as k}from"./ComposedChart-Bi835KLK.js";import{X as K}from"./XAxis-lXVpcdL_.js";import{L as v}from"./Legend-XdJYVQLU.js";import{B as a}from"./Bar-DRIkpR6P.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DlDdOAOd.js";import"./get-CjriyByo.js";import"./Label-BJgiJaqx.js";import"./Text-sjIB-M7z.js";import"./ZIndexLayer-DBMKnfZP.js";import"./index-Bf9xwcAz.js";import"./index-CDaOesY1.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-QgW26bOF.js";import"./redux-toolkit.esm-Bwgt0U7_.js";import"./axisSelectors-Icf_7UbH.js";import"./diverging-CJgxpDQ6.js";import"./CartesianAxis-KXIh7UdN.js";import"./Layer-p1PR4-xs.js";import"./types-B-KzsPJL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CtkpaDGd.js";import"./index-DQW2z4d_.js";import"./index-CMpX3R_8.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BbzhZTQk.js";import"./index-LfDdl98h.js";import"./fillDefinitions-CL0bqzBS.js";import"./CartesianChart-Ca9M-EjG.js";import"./chartDataContext-BSNlWD0r.js";import"./CategoricalChart-BKLDMkO5.js";import"./Symbols-ClLVqWx0.js";import"./symbol-sbq98L93.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DpqffFFY.js";import"./uniqBy-BEGVuYzU.js";import"./iteratee-BVjn98sy.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-C_lEgU9m.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DFNtr00H.js";import"./useAnimationId-DiF8E3eS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B6ie2uje.js";import"./tooltipContext-Bb-oxe9a.js";import"./ErrorBarContext-FaOTdZHF.js";import"./activeStyles-BRiCUxeh.js";import"./SetGraphicalItem-DfXSrpOr.js";import"./getZIndexFromUnknown-BtJar7vT.js";import"./useEffectiveDataKey-X6_5O-o9.js";import"./omit-EvWeDx20.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
