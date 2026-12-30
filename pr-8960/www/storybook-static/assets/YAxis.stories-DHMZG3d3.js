import{R as t}from"./iframe-DjEsjjeD.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-DrwgToh-.js";import{R as h}from"./zIndexSlice-BUN22SHM.js";import{L as A}from"./LineChart-v36snEgY.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-xtCQUxNa.js";import{X as f}from"./XAxis-DrBOxCES.js";import{L as E}from"./Legend-Dx1ItXHM.js";import{L as i}from"./Line-D6l8Vsa3.js";import{T as v}from"./Tooltip-BnVk7Fac.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-By7U30fT.js";import"./get-DkFe6FfX.js";import"./Label-CpPUBAdY.js";import"./Text-C7USCPSF.js";import"./ZIndexLayer-DEaP-Hlr.js";import"./index-51nmizKt.js";import"./index-CJ4Ofh12.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-D0pbKgUB.js";import"./redux-toolkit.esm-DGkSKs_N.js";import"./zoomAnimationRegistry-ClUZOoCR.js";import"./renderedTicksSlice-D8hDfe74.js";import"./index-CMN38QhF.js";import"./index-C2lj20R4.js";import"./axisSelectors-DX_YMat_.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DNSV1HQW.js";import"./tags-1ets24TJ.js";import"./Layer-CmKqPBI7.js";import"./types-DkM8krWp.js";import"./getTicks-BLh4-UMa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BmoaZIPh.js";import"./index-_eoJPofn.js";import"./fillDefinitions-1_vbh9cH.js";import"./CartesianChart-QXeQMyHb.js";import"./chartDataContext-C8ZKTd_y.js";import"./CategoricalChart-fvQthSBq.js";import"./Symbols-BAgpewd6.js";import"./symbol-CbTAEUJ6.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-DcCRvgZc.js";import"./step-P2GXuoDd.js";import"./useAnimationId-DtKP4ECr.js";import"./dataEntryStyles-TjUZ-xNO.js";import"./ActivePoints-DEAgRwdT.js";import"./Dot-qud5kmFy.js";import"./activeStyles-BEBYnh03.js";import"./ErrorBarContext-DHqaMNb9.js";import"./SetGraphicalItem-DnX7t-On.js";import"./useIsDotOffScreen-Cvzg9KLS.js";import"./ActiveShapeUtils-C_VGqoip.js";import"./useEffectiveDataKey-V_O3tiSR.js";import"./Cross-BPDzYbfT.js";import"./Rectangle-yNf9xGmb.js";import"./util-Dxo8gN5i.js";import"./Sector-C5Aspu1i.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
