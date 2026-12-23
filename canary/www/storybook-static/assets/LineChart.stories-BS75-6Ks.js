import{r as i,R as e}from"./iframe-LefvSoNK.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-C8HFa0qQ.js";import{R as C}from"./zIndexSlice-C_nK-t-C.js";import{L as s}from"./Line-B0Z53wbe.js";import{X as p}from"./XAxis-BGv9sX39.js";import{T as c}from"./Tooltip-BObCk_AD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CevNS88N.js";import"./resolveDefaultProps-CO2rA0Bu.js";import"./get-DkFe6FfX.js";import"./axisSelectors-vQPYgHzB.js";import"./redux-toolkit.esm-KZUeoIG1.js";import"./index-DCkvlVgU.js";import"./index-do7iuxFW.js";import"./polarAxisSelectors-DVImMmtM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CsH8D5PT.js";import"./index-B6XZGW2C.js";import"./renderedTicksSlice-Dyv2GNu5.js";import"./index-DuKIsmWz.js";import"./fillDefinitions-CuZEFoTO.js";import"./CartesianChart-DQq12C2v.js";import"./chartDataContext-DuOm4-xz.js";import"./CategoricalChart-BG0d4-ob.js";import"./useIsDotOffScreen-JLUSIHcy.js";import"./dataEntryStyles-C-Mh4Ty5.js";import"./Label-D-zbDj6P.js";import"./Text-D34iMlhp.js";import"./ZIndexLayer-Cy8qgqE6.js";import"./Layer-DDBMmhLz.js";import"./Curve-Dm0zhW14.js";import"./types-BFpcLIL8.js";import"./step-DkfNORXU.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B6I_vXTZ.js";import"./ActivePoints-FLTZ4FzJ.js";import"./Dot-Cwpfs0Z5.js";import"./Symbols-idX9kwTQ.js";import"./symbol-BMwC5gHz.js";import"./activeStyles-Dnwcirbi.js";import"./ErrorBarContext-CVtOHtty.js";import"./SetGraphicalItem-2drze97E.js";import"./ActiveShapeUtils-7gVRKNFL.js";import"./useEffectiveDataKey-DO6sx1G0.js";import"./CartesianAxis-B9dX2m2I.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DTJ6-2Mh.js";import"./Rectangle-CcmkGtge.js";import"./util-Dxo8gN5i.js";import"./Sector-BIie8p5N.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const [isHovered, setIsHovered] = useState(false);
    const onMouseEnter = useCallback(() => {
      setIsHovered(true);
    }, [setIsHovered]);
    const onMouseLeave = useCallback(() => {
      setIsHovered(false);
    }, [setIsHovered]);
    return <ResponsiveContainer width="100%" height={400}>
        <LineChart {...args}>
          <Line onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} dataKey="uv" strokeWidth={isHovered ? 8 : 4} animationDuration={5000} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData
  }
}`,...(u=(l=r.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var g,v,h;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <div>
        <LineChart {...args} id="BookOne" className="BookOne">
          <Line isAnimationActive={false} name="BookOne" type="monotone" dataKey="uv" stroke="#111" />
          <XAxis dataKey="name" />
          <Tooltip active />
        </LineChart>
        <LineChart {...args} id="BookTwo" className="BookTwo">
          <Line isAnimationActive={false} name="BookTwo" type="monotone" dataKey="uv" stroke="#ff7300" />
          <XAxis dataKey="name" />
          <Tooltip />
        </LineChart>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData,
    syncId: 'example-syncId',
    width: 400,
    height: 400
  }
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Se as __namedExportsOrder,Ie as default};
