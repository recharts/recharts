import{R as t}from"./iframe-BKGJjFnC.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-C0eZ9I1x.js";import{R as l}from"./zIndexSlice-BiAifgCT.js";import{C as x}from"./ComposedChart-mfzYA23c.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Di57YNEW.js";import{L as a}from"./Line-7670FIn1.js";import{X as c}from"./XAxis-Bn_ez5z0.js";import{T as g}from"./Tooltip-B_0DrOc5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BKOrA6TO.js";import"./get-DkFe6FfX.js";import"./Label-CGWji9dC.js";import"./Text--IS52FDy.js";import"./ZIndexLayer-DCPOrcaw.js";import"./index-DTmK0uWN.js";import"./index-CMji2Oew.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Db_niTfN.js";import"./redux-toolkit.esm-B8_ZRrOU.js";import"./axisSelectors-D4E5BNrB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D3uQ236U.js";import"./tags-1ets24TJ.js";import"./Layer-BDPZfIoX.js";import"./types-CwBHeChl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DzGtIJeK.js";import"./index-DUHiiU4S.js";import"./index-B1u2Jduj.js";import"./RechartsWrapper-C4p7XybG.js";import"./index-CmaQj0-2.js";import"./fillDefinitions-w3X5B2wL.js";import"./CartesianChart-D-Lj7L5n.js";import"./chartDataContext-eicXhT1b.js";import"./CategoricalChart-dqq0SJJ3.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DgzChN0y.js";import"./Rectangle-BdOOEwpu.js";import"./useAnimationId-COQFA1mP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DoY7ODZj.js";import"./tooltipContext-DOdPIitI.js";import"./ErrorBarContext-BZ4w27Ep.js";import"./activeStyles-WWAobHtA.js";import"./SetGraphicalItem-Bq-gJoYF.js";import"./getZIndexFromUnknown-C3eajWuO.js";import"./useEffectiveDataKey-n1mgwaTX.js";import"./getRadiusAndStrokeWidthFromDot-ByRrZBUb.js";import"./Curve-DwX0h7P3.js";import"./step-CapgKn69.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D18-uaGj.js";import"./Dot-93zpbuSo.js";import"./Symbols-Ckh_JpNO.js";import"./symbol-CX5-4cGS.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BGI458TY.js";import"./Sector-dNCj00S_.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
