import{R as t}from"./iframe-TePIxSql.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-DFLkgane.js";import{R as h}from"./zIndexSlice-mXjMd11W.js";import{L as A}from"./LineChart-a4D-G2Dy.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-Bud5YCYE.js";import{X as f}from"./XAxis-BSDS5UU6.js";import{L as E}from"./Legend-D_-8s3NX.js";import{L as i}from"./Line-C1fHQa1J.js";import{T as v}from"./Tooltip-CvpEgpRT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B40xLmoh.js";import"./get-DkFe6FfX.js";import"./Label-Cwa8APwi.js";import"./Text-Cza809Kh.js";import"./ZIndexLayer-CLqUXpql.js";import"./index-BX-0FK-z.js";import"./index-DnU7MC24.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CoUNEuAt.js";import"./redux-toolkit.esm-BoeXorXw.js";import"./zoomAnimationRegistry-BR7Hstvk.js";import"./renderedTicksSlice-BvmhM-hi.js";import"./index-BPnoGM86.js";import"./index-ClMsjAiF.js";import"./axisSelectors-Bl1Uvdyp.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-6xEcO28-.js";import"./tags-1ets24TJ.js";import"./Layer-BmT2zrpG.js";import"./types-Bx3wykIu.js";import"./getTicks-CNisimwa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CHCTk-FV.js";import"./index-DPXaj-Ns.js";import"./fillDefinitions-DSiKr5Yq.js";import"./CartesianChart-CZNN-sEH.js";import"./chartDataContext-BkBYCvjE.js";import"./CategoricalChart-Dkos94GK.js";import"./Symbols-BdarnX1D.js";import"./symbol-D-hoXxMK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-DNt5XYHW.js";import"./step-Cz87JRMM.js";import"./useAnimationId-DFCTbVkA.js";import"./dataEntryStyles-BCnlLyFm.js";import"./ActivePoints-CNA0QD3r.js";import"./Dot-DnTwrhSy.js";import"./activeStyles-BGV4sqyK.js";import"./ErrorBarContext-Cjl1VgU6.js";import"./SetGraphicalItem-dp8pD0-w.js";import"./useIsDotOffScreen-C8hfFLGO.js";import"./ActiveShapeUtils-DMHAcSYP.js";import"./useEffectiveDataKey-CFL4MbsO.js";import"./Cross-CDqHA92S.js";import"./Rectangle-jj8Ge-F5.js";import"./util-Dxo8gN5i.js";import"./Sector-CXyzowrf.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Mt as __namedExportsOrder,jt as default};
