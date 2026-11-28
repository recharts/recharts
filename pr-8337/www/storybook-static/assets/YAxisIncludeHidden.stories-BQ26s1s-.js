import{r as f,R as e}from"./iframe-DH3RJcHd.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BQTpFtN5.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CG27LI3b.js";import{C as k}from"./ComposedChart-41yysdlf.js";import{X as K}from"./XAxis-BVRlEKwL.js";import{L as v}from"./Legend-B51wIYeH.js";import{B as a}from"./Bar-ckmaDuKW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dal177Zv.js";import"./get-CjriyByo.js";import"./Label-BvpaV5nM.js";import"./Text-a0WSZrfg.js";import"./ZIndexLayer-D_1ArbH6.js";import"./index-BnkHnNQ8.js";import"./index-BXYaPA1-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BBz2k2LV.js";import"./redux-toolkit.esm-DbIt4ahr.js";import"./axisSelectors-C7ljRB99.js";import"./diverging-Ddbi3Gz0.js";import"./CartesianAxis-VD4BSmY1.js";import"./Layer-DDIEv7eb.js";import"./types-DLLJ5ijs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dscrx8Mj.js";import"./index-BEshHnD8.js";import"./index-Ce9M9HA9.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BjTM2veI.js";import"./index-Cs7MR0m0.js";import"./fillDefinitions-m4wFbHsR.js";import"./CartesianChart-HDfUEmai.js";import"./chartDataContext-CkQE2VBQ.js";import"./CategoricalChart-BVtkoOaw.js";import"./Symbols-DO0LYaQz.js";import"./symbol-CvNwPhzJ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bza8zHMg.js";import"./uniqBy-pvvvuTyS.js";import"./iteratee-B7xClAMS.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-BWzcbeSc.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BMhSd423.js";import"./useAnimationId-lRIGQtsk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-fMQV70Wb.js";import"./tooltipContext-CMyEq0tH.js";import"./ErrorBarContext-C5VgpRDI.js";import"./activeStyles-kMZiZ_xM.js";import"./SetGraphicalItem-tNoBMldf.js";import"./getZIndexFromUnknown-C_8joXKm.js";import"./useEffectiveDataKey-BCL5SklG.js";import"./omit-D7l6yDiP.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
