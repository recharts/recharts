import{R as t}from"./iframe-h794G4Sj.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Oaf1urWW.js";import{R as l}from"./zIndexSlice-fa8JD1c9.js";import{C as x}from"./ComposedChart-D7oSHoNP.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-GoSwmW4j.js";import{L as a}from"./Line-CE3hWgpI.js";import{X as c}from"./XAxis-B9e4GSpX.js";import{T as g}from"./Tooltip-BKXagAT-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-De7ErHWO.js";import"./get-cmkoey9f.js";import"./Label-Cmvz8pQK.js";import"./Text-D1POLMSv.js";import"./ZIndexLayer-DZTbsFii.js";import"./index-BZ0Ccd3G.js";import"./index-DBGzGKlO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BMHHxtCy.js";import"./redux-toolkit.esm-BFpNA_gk.js";import"./axisSelectors-SSDbeytH.js";import"./diverging-DqT7rVOj.js";import"./CartesianAxis-DEns_wVK.js";import"./Layer-op-XsDsj.js";import"./types-DUcX0zXJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D373awOc.js";import"./index-CUkUjyeS.js";import"./index-Q5WUkjul.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-m6iQ7cUB.js";import"./index-DD1DHM3v.js";import"./fillDefinitions-C6k7Ztsx.js";import"./CartesianChart-TpkrowFj.js";import"./chartDataContext-DAXHxWmA.js";import"./CategoricalChart-Cl_ShRLp.js";import"./dataEntryStyles-D-UKgLz5.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BBTH01Ch.js";import"./useAnimationId-B8KuKJI3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-iO6Nil77.js";import"./tooltipContext-DqP1-TaJ.js";import"./ErrorBarContext-fL-metzF.js";import"./activeStyles-D-M9lTY0.js";import"./SetGraphicalItem-CKGXrCVU.js";import"./getZIndexFromUnknown-tRC0FTIw.js";import"./useEffectiveDataKey-DNsSTqkn.js";import"./useZoomAwareAnimation-DJ8ZkwK1.js";import"./omit-nNB4pXee.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-PQYduJc7.js";import"./Curve-C2yn6o_B.js";import"./step-vZRgJBmN.js";import"./path-BBMZd4YL.js";import"./ActivePoints-EndlbhNH.js";import"./Dot-l0LL_Usk.js";import"./Symbols-D0gQs-bd.js";import"./symbol-BTcFaYQk.js";import"./getUniqPayload-B5euwL7Q.js";import"./uniqBy-DwccZsX1.js";import"./iteratee-CouMBgJB.js";import"./Cross-D1B54bXX.js";import"./Sector-BweeIVHd.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
