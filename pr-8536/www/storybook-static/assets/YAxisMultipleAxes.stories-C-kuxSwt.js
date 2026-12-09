import{R as t}from"./iframe-C39XAXSE.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BmfClZ49.js";import{R as l}from"./zIndexSlice-KZTZgzUz.js";import{C as x}from"./ComposedChart-D_t0e0e1.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CdTJRKDO.js";import{L as a}from"./Line-9fcfIMbt.js";import{X as c}from"./XAxis-DDh-SPN7.js";import{T as g}from"./Tooltip-D1UDGjda.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_OHKrjC.js";import"./get-DleaNqK5.js";import"./Label-DEoliWcL.js";import"./Text-DIiegtv2.js";import"./ZIndexLayer-DbFSY22B.js";import"./index-DkdV1SA8.js";import"./index-E67Nn2U5.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BVry1cFe.js";import"./redux-toolkit.esm-B7gXil2i.js";import"./axisSelectors-BP2sgXgi.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BNWFL4KL.js";import"./Layer-CnL6sJpH.js";import"./types-D0t4ShoG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bals52Nd.js";import"./index-C8p-dO9Y.js";import"./index-DkzdllN7.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-B9qS9PVQ.js";import"./index-W9EzK7UD.js";import"./fillDefinitions-TbCoCAeC.js";import"./CartesianChart-CPymeKzW.js";import"./chartDataContext-DTofVs67.js";import"./CategoricalChart-DYB4t47V.js";import"./dataEntryStyles-C31z5gfd.js";import"./Rectangle-B1_qqL0_.js";import"./useAnimationId-DU3K70Kk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dh55jj7y.js";import"./tooltipContext-BQhoe7sc.js";import"./ErrorBarContext-C6kH1z1i.js";import"./activeStyles-CBZf9DuR.js";import"./SetGraphicalItem-DsixadOi.js";import"./getZIndexFromUnknown-DXm675eH.js";import"./useEffectiveDataKey-mgen9lvF.js";import"./omit-Bbgti1Uv.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-Cm4aaoUY.js";import"./Curve-BQO4SVRh.js";import"./step-G2tIeq8g.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DozOiIqQ.js";import"./Dot-bRJfAdYb.js";import"./Symbols-Bw7TzcLW.js";import"./symbol-Bdcw3aZv.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CS5n_uH_.js";import"./Sector-DXOcYFRa.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
