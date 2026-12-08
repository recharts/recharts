import{r as f,R as e}from"./iframe-E2wcIDtR.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DB9HqXLt.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BbCuaMJ2.js";import{C as k}from"./ComposedChart-bDawSOkp.js";import{X as K}from"./XAxis-BACCkBRE.js";import{L as v}from"./Legend-BomoSgbZ.js";import{B as a}from"./Bar-B0laSjDI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CQWiHgeL.js";import"./get-cmkoey9f.js";import"./Label-CrkP2NEu.js";import"./Text-B5hhXUlk.js";import"./ZIndexLayer-DiT_7wTz.js";import"./index-DFaZdhyt.js";import"./index-hXWgREqP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CLKv90AN.js";import"./redux-toolkit.esm-JYS2LPTP.js";import"./axisSelectors-1_VXAR5r.js";import"./diverging-DBTdbjfD.js";import"./CartesianAxis-opLehof3.js";import"./Layer-C0YkVr4L.js";import"./types-CNtmp2K0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C9iZYB8o.js";import"./index-BtXmyFse.js";import"./index-BqyOvZtk.js";import"./RechartsWrapper-Bqaff60J.js";import"./index-NlhXn3Cm.js";import"./fillDefinitions-Cxe_LDcY.js";import"./CartesianChart-CG6C3Nm0.js";import"./chartDataContext-CZj1s5cg.js";import"./CategoricalChart-CzY63iWh.js";import"./Symbols-BSa62ojo.js";import"./symbol-9xdGTtdD.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-RgFq3-Au.js";import"./uniqBy-BQ6R7vPR.js";import"./iteratee-CNpaHrQ4.js";import"./isArguments-_9Z2AqP1.js";import"./dataEntryStyles-SUklJBkP.js";import"./Rectangle-D564Dzhv.js";import"./useAnimationId-MJu2JxDZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cv1y-IwC.js";import"./tooltipContext-DHNbpbKx.js";import"./ErrorBarContext-CFM-pUjM.js";import"./activeStyles-VIZpZPiM.js";import"./SetGraphicalItem-DSZwGaxw.js";import"./getZIndexFromUnknown-DpqfPqwa.js";import"./useEffectiveDataKey-CMKfSmKy.js";import"./useZoomAwareAnimation-CMbPFI3N.js";import"./omit-Ciu9MhGa.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
