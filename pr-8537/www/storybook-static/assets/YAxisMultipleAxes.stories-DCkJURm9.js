import{R as t}from"./iframe-yFxndowK.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CT_KQe7-.js";import{R as l}from"./zIndexSlice-BBIWN-GI.js";import{C as x}from"./ComposedChart-O2qiSKL6.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-tGEaLnDW.js";import{L as a}from"./Line-PS1UeKrJ.js";import{X as c}from"./XAxis-Bu-3v3cL.js";import{T as g}from"./Tooltip-D2Pc9DXl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-W3OMmxod.js";import"./get-DleaNqK5.js";import"./Label-uHM-iDtn.js";import"./Text-CoXyO2pF.js";import"./ZIndexLayer-DLVFilzh.js";import"./index-DAPunmsO.js";import"./index-BLFldjyt.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DmfQnUKM.js";import"./redux-toolkit.esm-B7HtNu47.js";import"./axisSelectors-4hDmUW9A.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C4loAsQ6.js";import"./Layer-IjQ2Gg7z.js";import"./types-DfM4SGLD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cmb2WjEW.js";import"./index-DwKCI3nQ.js";import"./index-tBYA-U_2.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-COlhSi04.js";import"./index-2JF6q8ml.js";import"./fillDefinitions-Bu72MxTp.js";import"./CartesianChart-40N3rhwO.js";import"./chartDataContext-C0IICFYt.js";import"./CategoricalChart-Ba_3mGtM.js";import"./dataEntryStyles-BnmJifg4.js";import"./Rectangle-DbkJfeWK.js";import"./useAnimationId-CdBniuIs.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dc8EXbfO.js";import"./tooltipContext-B0rAkf9M.js";import"./ErrorBarContext-CqT2yI1P.js";import"./activeStyles-DWrYPpWR.js";import"./SetGraphicalItem-CzbkjPEY.js";import"./getZIndexFromUnknown-VwH-Ko8p.js";import"./useEffectiveDataKey-D0X-dGIu.js";import"./omit-BuqbADgR.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-Bs8RKCAO.js";import"./Curve-gd6n7raO.js";import"./step-D7nps890.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dchhf8TC.js";import"./Dot-8xECrmlG.js";import"./Symbols-D4tQZZo2.js";import"./symbol-Bl_0yEbX.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BHuB1WfH.js";import"./Sector-ChLENB-U.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
