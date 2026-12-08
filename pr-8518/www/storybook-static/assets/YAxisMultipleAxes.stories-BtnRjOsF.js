import{R as t}from"./iframe-E2wcIDtR.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DB9HqXLt.js";import{R as l}from"./zIndexSlice-BbCuaMJ2.js";import{C as x}from"./ComposedChart-bDawSOkp.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B0laSjDI.js";import{L as a}from"./Line-DXB_uvLx.js";import{X as c}from"./XAxis-BACCkBRE.js";import{T as g}from"./Tooltip-DActK4Px.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CQWiHgeL.js";import"./get-cmkoey9f.js";import"./Label-CrkP2NEu.js";import"./Text-B5hhXUlk.js";import"./ZIndexLayer-DiT_7wTz.js";import"./index-DFaZdhyt.js";import"./index-hXWgREqP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CLKv90AN.js";import"./redux-toolkit.esm-JYS2LPTP.js";import"./axisSelectors-1_VXAR5r.js";import"./diverging-DBTdbjfD.js";import"./CartesianAxis-opLehof3.js";import"./Layer-C0YkVr4L.js";import"./types-CNtmp2K0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C9iZYB8o.js";import"./index-BtXmyFse.js";import"./index-BqyOvZtk.js";import"./RechartsWrapper-Bqaff60J.js";import"./index-NlhXn3Cm.js";import"./fillDefinitions-Cxe_LDcY.js";import"./CartesianChart-CG6C3Nm0.js";import"./chartDataContext-CZj1s5cg.js";import"./CategoricalChart-CzY63iWh.js";import"./dataEntryStyles-SUklJBkP.js";import"./Rectangle-D564Dzhv.js";import"./useAnimationId-MJu2JxDZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cv1y-IwC.js";import"./tooltipContext-DHNbpbKx.js";import"./ErrorBarContext-CFM-pUjM.js";import"./activeStyles-VIZpZPiM.js";import"./SetGraphicalItem-DSZwGaxw.js";import"./getZIndexFromUnknown-DpqfPqwa.js";import"./useEffectiveDataKey-CMKfSmKy.js";import"./useZoomAwareAnimation-CMbPFI3N.js";import"./omit-Ciu9MhGa.js";import"./isArguments-_9Z2AqP1.js";import"./getRadiusAndStrokeWidthFromDot-CBZZA28J.js";import"./Curve-BO6ohFie.js";import"./step-DXBlY-sp.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B3JxMZDK.js";import"./Dot-sEMW3_UL.js";import"./Symbols-BSa62ojo.js";import"./symbol-9xdGTtdD.js";import"./getUniqPayload-RgFq3-Au.js";import"./uniqBy-BQ6R7vPR.js";import"./iteratee-CNpaHrQ4.js";import"./Cross-2lZEe9ip.js";import"./Sector-Cdb82rh7.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
